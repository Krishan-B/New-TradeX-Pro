import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { Wallet } from '../types/user';
import { Position } from '../types/trading';
import { calculateEquity, calculateMarginLevel, calculateFreeMargin } from '../utils/calculations';

interface PortfolioState {
  wallet: Wallet | null;
  balance: number;
  equity: number;
  marginUsed: number;
  marginFree: number;
  marginLevel: number | null;
  floatingPnL: number;
  isLoading: boolean;

  // Actions
  fetchWallet: () => Promise<void>;
  updateWallet: (positions: Position[]) => void;
  calculateEquity: (positions: Position[]) => void;
  calculateMargins: (positions: Position[]) => void;
  refreshWalletFromDB: () => Promise<void>;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  wallet: null,
  balance: 0,
  equity: 0,
  marginUsed: 0,
  marginFree: 0,
  marginLevel: null,
  floatingPnL: 0,
  isLoading: false,

  fetchWallet: async () => {
    set({ isLoading: true });

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) {
        return;
      }

      const { data, error } = await supabase
        .from('wallets')
        .select('*')
        .eq('user_id', session.session.user.id)
        .single();

      if (data && !error) {
        const wallet = data as Wallet;
        set({
          wallet,
          balance: wallet.balance,
          equity: wallet.equity,
          marginUsed: wallet.margin_used,
          marginFree: wallet.margin_free,
          marginLevel: wallet.margin_level,
        });
      }
    } catch (error) {
      console.error('Failed to fetch wallet:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  updateWallet: (positions: Position[]) => {
    const state = get();

    // Calculate floating P&L
    const floatingPnL = positions.reduce((sum, pos) => sum + pos.profit_loss, 0);

    // Calculate equity
    const equity = state.balance + floatingPnL;

    // Calculate total margin used
    const marginUsed = positions.reduce((sum, pos) => sum + pos.margin_required, 0);

    // Calculate free margin
    const marginFree = calculateFreeMargin(equity, marginUsed);

    // Calculate margin level
    const marginLevel = calculateMarginLevel(equity, marginUsed);

    set({
      floatingPnL,
      equity,
      marginUsed,
      marginFree,
      marginLevel,
    });

    // Update wallet in database (async, don't wait)
    get().refreshWalletFromDB();
  },

  calculateEquity: (positions: Position[]) => {
    const { balance } = get();
    const equity = calculateEquity(balance, positions);
    set({ equity });
  },

  calculateMargins: (positions: Position[]) => {
    const { equity } = get();

    const marginUsed = positions.reduce((sum, pos) => sum + pos.margin_required, 0);
    const marginFree = calculateFreeMargin(equity, marginUsed);
    const marginLevel = calculateMarginLevel(equity, marginUsed);

    set({
      marginUsed,
      marginFree,
      marginLevel,
    });
  },

  refreshWalletFromDB: async () => {
    const { wallet, equity, marginUsed, marginFree, marginLevel } = get();
    if (!wallet) return;

    try {
      // Update wallet in database
      await supabase
        .from('wallets')
        .update({
          equity,
          margin_used: marginUsed,
          margin_free: marginFree,
          margin_level: marginLevel,
          updated_at: new Date().toISOString(),
        })
        .eq('id', wallet.id);
    } catch (error) {
      console.error('Failed to update wallet in DB:', error);
    }
  },
}));
