import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { UserProfile } from '../types/user';
import { User } from '@supabase/supabase-js';
import { startTradingProcessor, stopTradingProcessor } from '../services/tradingProcessor';
import { showKYCApprovedNotification } from '../utils/notifications';

// Keep a reference to the realtime channel subscription for the current user
let userChannel: any = null;
// Debounce timer for profile change events to prevent flapping
let profileChangeTimer: ReturnType<typeof setTimeout> | null = null;

async function subscribeToUserProfile(userId: string, onChange: (profile: UserProfile) => void) {
  try {
    // Unsubscribe previous channel if any
    if (userChannel) {
      try {
        await supabase.removeChannel(userChannel);
      } catch (e) {
        // ignore
      }
      userChannel = null;
    }

    userChannel = supabase
      .channel(`users_profile_${userId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'users', filter: `id=eq.${userId}` },
        (payload) => {
          const newProfile = payload.new as UserProfile;
          onChange(newProfile);
        }
      )
      .subscribe();
  } catch (err) {
    console.warn('Failed to subscribe to user profile changes', err);
  }
}

async function unsubscribeUserProfile() {
  if (!userChannel) return;
  try {
    await supabase.removeChannel(userChannel);
  } catch (err) {
    console.warn('Failed to remove user profile channel', err);
  }
  userChannel = null;
}

interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setIsAdmin: (isAdmin: boolean) => void;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  loginWithGoogle: () => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  checkAdmin: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<{ error: string | null }>;
  initialize: () => Promise<void>;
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
      });

      if (error) {
        return { error: error.message };
      }

      if (data.user) {
        set({ user: data.user, isAuthenticated: true });
        await get().fetchProfile();
        await get().checkAdmin();
        // Start trading processor for this user (if KYC approved)
        try {
          const profile = get().profile as UserProfile | null;
          if (profile && profile.kyc_status === 'approved') {
            startTradingProcessor(data.user.id);
          }
        } catch (e) {
          console.warn('Failed to start trading processor after login', e);
        }
        // Subscribe to realtime profile changes to react to KYC approval
        try {
          await subscribeToUserProfile(data.user.id, (newProfile) => {
            // Debounce profile updates to avoid flapping
            if (profileChangeTimer) clearTimeout(profileChangeTimer);
            const previousStatus = (get().profile as UserProfile | null)?.kyc_status;
            profileChangeTimer = setTimeout(() => {
              set({ profile: newProfile });

              // If KYC transitioned to approved, notify and start processor
              if (previousStatus !== 'approved' && newProfile.kyc_status === 'approved') {
                try {
                  showKYCApprovedNotification();
                } catch (err) {
                  console.warn('Failed to show KYC approved notification', err);
                }
                try {
                  startTradingProcessor(data.user!.id);
                } catch (e) {
                  console.warn('Failed to start trading processor on KYC approve', e);
                }
              }

              // If status is no longer approved, stop processor
              if (newProfile.kyc_status !== 'approved') {
                try {
                  stopTradingProcessor();
                } catch (e) {
                  console.warn('Failed to stop trading processor on KYC change', e);
                }
              }

              profileChangeTimer = null;
            }, 800);
          });
        } catch (e) {
          console.warn('Failed to subscribe to profile updates after login', e);
        }
      }

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Login failed' };
    }
  },

  loginWithGoogle: async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        return { error: error.message };
      }

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Google login failed' };
    }
  },

  logout: async () => {
    await supabase.auth.signOut();
    // Stop background trading processor when user logs out
    try {
      stopTradingProcessor();
    } catch (e) {
      console.warn('Error stopping trading processor on logout', e);
    }

    // Unsubscribe from realtime profile changes
    try {
      await unsubscribeUserProfile();
    } catch (e) {
      console.warn('Failed to unsubscribe user profile on logout', e);
    }

    set({
      user: null,
      profile: null,
      isAdmin: false,
      isAuthenticated: false,
    });
  },

  fetchProfile: async () => {
    const { user } = get();
    if (!user) return;

    const { data, error } = await supabase.from('users').select('*').eq('id', user.id).single();

    if (data && !error) {
      set({ profile: data as UserProfile });
    }
  },

  checkAdmin: async () => {
    const { user } = get();
    if (!user) return;

    const { data } = await supabase.from('admins').select('id').eq('id', user.id).single();

    set({ isAdmin: !!data });
  },

  updateProfile: async (data: Partial<UserProfile>) => {
    const { user, profile } = get();
    if (!user || !profile) {
      return { error: 'Not authenticated' };
    }

    const { error } = await supabase.from('users').update(data).eq('id', user.id);

    if (error) {
      return { error: error.message };
    }

    // Refresh profile
    await get().fetchProfile();
    return { error: null };
  },

  initialize: async () => {
    set({ isLoading: true });

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user) {
      set({ user: session.user, isAuthenticated: true });
      await get().fetchProfile();
      await get().checkAdmin();

      // Start trading processor if profile exists and KYC approved
      try {
        const profile = get().profile as UserProfile | null;
        if (profile && profile.kyc_status === 'approved') {
          startTradingProcessor(session.user.id);
        }
      } catch (e) {
        console.warn('Failed to start trading processor during initialize', e);
      }
      // Subscribe to realtime profile changes
      try {
        await subscribeToUserProfile(session.user.id, (newProfile) => {
          if (profileChangeTimer) clearTimeout(profileChangeTimer);
          const previousStatus = (get().profile as UserProfile | null)?.kyc_status;
          profileChangeTimer = setTimeout(() => {
            set({ profile: newProfile });

            if (previousStatus !== 'approved' && newProfile.kyc_status === 'approved') {
              try {
                showKYCApprovedNotification();
              } catch (err) {
                console.warn('Failed to show KYC approved notification', err);
              }
              try {
                startTradingProcessor(session.user!.id);
              } catch (e) {
                console.warn('Failed to start trading processor on KYC approve', e);
              }
            }

            if (newProfile.kyc_status !== 'approved') {
              try {
                stopTradingProcessor();
              } catch (e) {
                console.warn('Failed to stop trading processor on KYC change', e);
              }
            }

            profileChangeTimer = null;
          }, 800);
        });
      } catch (e) {
        console.warn('Failed to subscribe to profile updates during initialize', e);
      }
    }

    set({ isLoading: false });

    // Listen for auth changes
    supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        set({ user: session.user, isAuthenticated: true });
        await get().fetchProfile();
        await get().checkAdmin();

        // Start the trading processor on auth sign-in if KYC approved
        try {
          const profile = get().profile as UserProfile | null;
          if (profile && profile.kyc_status === 'approved') {
            startTradingProcessor(session.user.id);
          }
        } catch (e) {
          console.warn('Failed to start trading processor on auth change', e);
        }
        // Subscribe to realtime profile updates
        try {
          await subscribeToUserProfile(session.user.id, (newProfile) => {
            if (profileChangeTimer) clearTimeout(profileChangeTimer);
            const previousStatus = (get().profile as UserProfile | null)?.kyc_status;
            profileChangeTimer = setTimeout(() => {
              set({ profile: newProfile });

              if (previousStatus !== 'approved' && newProfile.kyc_status === 'approved') {
                try {
                  showKYCApprovedNotification();
                } catch (err) {
                  console.warn('Failed to show KYC approved notification', err);
                }
                try {
                  startTradingProcessor(session.user!.id);
                } catch (err) {
                  console.warn(
                    'Failed to start trading processor on KYC approve (auth change)',
                    err
                  );
                }
              }

              if (newProfile.kyc_status !== 'approved') {
                try {
                  stopTradingProcessor();
                } catch (err) {
                  console.warn('Failed to stop trading processor on KYC change (auth change)', err);
                }
              }

              profileChangeTimer = null;
            }, 800);
          });
        } catch (e) {
          console.warn('Failed to subscribe to profile updates on auth change', e);
        }
      } else {
        // Stop the trading processor on sign-out
        try {
          stopTradingProcessor();
        } catch (e) {
          console.warn('Failed to stop trading processor on auth change', e);
        }

        // Unsubscribe from realtime profile updates
        try {
          await unsubscribeUserProfile();
        } catch (err) {
          console.warn('Failed to unsubscribe profile on auth sign-out', err);
        }

        set({ user: null, profile: null, isAdmin: false, isAuthenticated: false });
      }
    });
  },
}));
