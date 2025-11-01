import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { Position, Order, OrderType, OrderSide } from '../types/trading';

interface TradingState {
  selectedSymbol: string | null;
  orderType: OrderType;
  volume: number;
  leverage: number;
  stopLoss: number | null;
  takeProfit: number | null;
  isOrderExecuting: boolean;
  openPositions: Position[];
  pendingOrders: Order[];
  orderHistory: Order[];
  isLoadingPositions: boolean;
  isLoadingOrders: boolean;

  // Actions
  selectSymbol: (symbol: string) => void;
  setOrderType: (orderType: OrderType) => void;
  setVolume: (volume: number) => void;
  setLeverage: (leverage: number) => void;
  setStopLoss: (stopLoss: number | null) => void;
  setTakeProfit: (takeProfit: number | null) => void;
  resetOrderForm: () => void;
  executeOrder: (
    side: OrderSide,
    price?: number
  ) => Promise<{ error: string | null; positionId?: string }>;
  closePosition: (positionId: string) => Promise<{ error: string | null }>;
  modifyPosition: (
    positionId: string,
    stopLoss: number | null,
    takeProfit: number | null
  ) => Promise<{ error: string | null }>;
  cancelOrder: (orderId: string) => Promise<{ error: string | null }>;
  fetchPositions: () => Promise<void>;
  fetchOrders: (status?: string) => Promise<void>;
  updatePositionPrice: (positionId: string, currentPrice: number, profitLoss: number) => void;
}

const DEFAULT_LEVERAGE = 100;
const DEFAULT_VOLUME = 0.01;

export const useTradingStore = create<TradingState>((set, get) => ({
  selectedSymbol: null,
  orderType: 'market',
  volume: DEFAULT_VOLUME,
  leverage: DEFAULT_LEVERAGE,
  stopLoss: null,
  takeProfit: null,
  isOrderExecuting: false,
  openPositions: [],
  pendingOrders: [],
  orderHistory: [],
  isLoadingPositions: false,
  isLoadingOrders: false,

  selectSymbol: (symbol) => {
    set({ selectedSymbol: symbol });
  },

  setOrderType: (orderType) => {
    set({ orderType });
  },

  setVolume: (volume) => {
    set({ volume });
  },

  setLeverage: (leverage) => {
    set({ leverage });
  },

  setStopLoss: (stopLoss) => {
    set({ stopLoss });
  },

  setTakeProfit: (takeProfit) => {
    set({ takeProfit });
  },

  resetOrderForm: () => {
    set({
      orderType: 'market',
      volume: DEFAULT_VOLUME,
      leverage: DEFAULT_LEVERAGE,
      stopLoss: null,
      takeProfit: null,
    });
  },

  executeOrder: async (side: OrderSide, price?: number) => {
    const { selectedSymbol, orderType, volume, leverage, stopLoss, takeProfit } = get();

    if (!selectedSymbol) {
      return { error: 'No symbol selected' };
    }

    set({ isOrderExecuting: true });

    try {
      // This will be implemented in tradingEngine service
      // For now, create a placeholder order
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) {
        return { error: 'Not authenticated' };
      }

      const orderData = {
        user_id: session.session.user.id,
        symbol: selectedSymbol,
        asset_class: 'forex', // TODO: Get from symbol config
        order_type: orderType,
        side,
        volume,
        requested_price: price || null,
        stop_loss: stopLoss,
        take_profit: takeProfit,
        leverage,
        status: 'pending',
      };

      const { data, error } = await supabase.from('orders').insert(orderData).select().single();

      if (error) {
        return { error: error.message };
      }

      // Refresh orders list
      await get().fetchOrders();

      return { error: null, positionId: data?.id };
    } catch (error: any) {
      return { error: error.message || 'Order execution failed' };
    } finally {
      set({ isOrderExecuting: false });
    }
  },

  closePosition: async (positionId: string) => {
    try {
      // This will be implemented properly with trading engine
      const { error } = await supabase.from('positions').delete().eq('id', positionId);

      if (error) {
        return { error: error.message };
      }

      // Refresh positions
      await get().fetchPositions();

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to close position' };
    }
  },

  modifyPosition: async (
    positionId: string,
    stopLoss: number | null,
    takeProfit: number | null
  ) => {
    try {
      const { error } = await supabase
        .from('positions')
        .update({ stop_loss: stopLoss, take_profit: takeProfit })
        .eq('id', positionId);

      if (error) {
        return { error: error.message };
      }

      // Refresh positions
      await get().fetchPositions();

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to modify position' };
    }
  },

  cancelOrder: async (orderId: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('id', orderId);

      if (error) {
        return { error: error.message };
      }

      // Refresh orders
      await get().fetchOrders();

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to cancel order' };
    }
  },

  fetchPositions: async () => {
    set({ isLoadingPositions: true });

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) {
        return;
      }

      const { data, error } = await supabase
        .from('positions')
        .select('*')
        .eq('user_id', session.session.user.id)
        .order('opened_at', { ascending: false });

      if (data && !error) {
        set({ openPositions: data as Position[] });
      }
    } catch (error) {
      console.error('Failed to fetch positions:', error);
    } finally {
      set({ isLoadingPositions: false });
    }
  },

  fetchOrders: async (status?: string) => {
    set({ isLoadingOrders: true });

    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) {
        return;
      }

      let query = supabase.from('orders').select('*').eq('user_id', session.session.user.id);

      if (status) {
        query = query.eq('status', status);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (data && !error) {
        const pending = data.filter((order: Order) => order.status === 'pending');
        const history = data.filter((order: Order) => order.status !== 'pending');

        set({ pendingOrders: pending, orderHistory: history });
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      set({ isLoadingOrders: false });
    }
  },

  updatePositionPrice: (positionId: string, currentPrice: number, profitLoss: number) => {
    set((state) => ({
      openPositions: state.openPositions.map((pos) =>
        pos.id === positionId
          ? {
              ...pos,
              current_price: currentPrice,
              profit_loss: profitLoss,
              updated_at: new Date().toISOString(),
            }
          : pos
      ),
    }));
  },
}));
