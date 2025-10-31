import { create } from 'zustand'
import { supabase } from '../services/supabase'
import { UserProfile, Admin } from '../types/user'
import { User } from '@supabase/supabase-js'

interface AuthState {
  user: User | null
  profile: UserProfile | null
  isAdmin: boolean
  isLoading: boolean
  isAuthenticated: boolean

  // Actions
  setUser: (user: User | null) => void
  setProfile: (profile: UserProfile | null) => void
  setIsAdmin: (isAdmin: boolean) => void
  login: (email: string, password: string) => Promise<{ error: string | null }>
  loginWithGoogle: () => Promise<{ error: string | null }>
  logout: () => Promise<void>
  fetchProfile: () => Promise<void>
  checkAdmin: () => Promise<void>
  updateProfile: (data: Partial<UserProfile>) => Promise<{ error: string | null }>
  initialize: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isAdmin: false,
  isLoading: true,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  setProfile: (profile) => set({ profile }),

  setIsAdmin: (isAdmin) => set({ isAdmin }),

  login: async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return { error: error.message }
      }

      if (data.user) {
        set({ user: data.user, isAuthenticated: true })
        await get().fetchProfile()
        await get().checkAdmin()
      }

      return { error: null }
    } catch (error: any) {
      return { error: error.message || 'Login failed' }
    }
  },

  loginWithGoogle: async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      })

      if (error) {
        return { error: error.message }
      }

      return { error: null }
    } catch (error: any) {
      return { error: error.message || 'Google login failed' }
    }
  },

  logout: async () => {
    await supabase.auth.signOut()
    set({
      user: null,
      profile: null,
      isAdmin: false,
      isAuthenticated: false,
    })
  },

  fetchProfile: async () => {
    const { user } = get()
    if (!user) return

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    if (data && !error) {
      set({ profile: data as UserProfile })
    }
  },

  checkAdmin: async () => {
    const { user } = get()
    if (!user) return

    const { data } = await supabase
      .from('admins')
      .select('id')
      .eq('id', user.id)
      .single()

    set({ isAdmin: !!data })
  },

  updateProfile: async (data: Partial<UserProfile>) => {
    const { user, profile } = get()
    if (!user || !profile) {
      return { error: 'Not authenticated' }
    }

    const { error } = await supabase
      .from('users')
      .update(data)
      .eq('id', user.id)

    if (error) {
      return { error: error.message }
    }

    // Refresh profile
    await get().fetchProfile()
    return { error: null }
  },

  initialize: async () => {
    set({ isLoading: true })

    const { data: { session } } = await supabase.auth.getSession()

    if (session?.user) {
      set({ user: session.user, isAuthenticated: true })
      await get().fetchProfile()
      await get().checkAdmin()
    }

    set({ isLoading: false })

    // Listen for auth changes
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        set({ user: session.user, isAuthenticated: true })
        await get().fetchProfile()
        await get().checkAdmin()
      } else {
        set({ user: null, profile: null, isAdmin: false, isAuthenticated: false })
      }
    })
  },
}))
