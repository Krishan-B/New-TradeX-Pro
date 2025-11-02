import { vi, describe, it, expect, beforeEach } from 'vitest';

// Mock tradingEngine functions used by processor
vi.mock('../src/services/tradingEngine', () => ({
  updatePositionPnL: vi.fn(async () => ({ success: true })),
  closePosition: vi.fn(async () => ({ success: true })),
  checkStopOut: vi.fn(async () => ({})),
  executeOrder: vi.fn(async () => ({ success: true })),
}));

// Mock marketData store
vi.mock('../src/store/marketDataStore', () => ({
  useMarketDataStore: {
    getState: () => ({
      prices: new Map([
        [
          'EURUSD',
          {
            bid: 1.1,
            ask: 1.12,
          },
        ],
      ]),
    }),
  },
}));

// Mock supabase to return controlled positions/orders/wallets
const mockPositions = [
  {
    id: 'pos1',
    user_id: 'user-1',
    symbol: 'EURUSD',
    volume: 1,
    margin_required: 1100,
    profit_loss: 0,
    side: 'buy',
    entry_price: 1.1,
    stop_loss: null,
    take_profit: null,
  },
];

const mockOrders: any[] = [];
const mockWallet = {
  user_id: 'user-1',
  balance: 10000,
  equity: 10000,
  margin_used: 0,
  margin_free: 10000,
  margin_level: null,
};

const mockUpdateSpy = vi.fn(async () => ({ data: null, error: null }));

vi.mock('../src/services/supabase', () => ({
  supabase: {
    from: (table: string) => {
      if (table === 'positions') {
        return {
          select: (_: string) => ({
            eq: async (_k: string, v: string) => ({
              data: mockPositions.filter((p) => p.user_id === v),
              error: null,
            }),
          }),
        };
      }

      if (table === 'orders') {
        return {
          select: (_: string) => ({
            eq: async (_k: string, v: string) => ({
              data: mockOrders.filter((o) => o.user_id === v),
              error: null,
            }),
          }),
        };
      }

      if (table === 'wallets') {
        return {
          select: (_: string) => ({
            eq: async (_k: string, v: string) => ({ data: mockWallet, error: null }),
            single: async () => ({ data: mockWallet, error: null }),
          }),
          update: mockUpdateSpy,
        };
      }

      if (table === 'transactions') {
        return {
          insert: async (_obj: any) => ({ data: null, error: null }),
        };
      }

      return {
        select: async () => ({ data: null, error: null }),
      };
    },
  },
}));

import processor from '../src/services/tradingProcessor';

describe('tradingProcessor', () => {
  beforeEach(() => {
    mockUpdateSpy.mockClear();
  });

  it('runs one tick and updates wallet', async () => {
    await processor.runProcessorOnce('user-1');

    // Expect wallet update called to set new equity/margin/free/level
    expect(mockUpdateSpy).toHaveBeenCalled();

    // Check that at least one update call included margin_level or equity
    const calledWith = mockUpdateSpy.mock.calls[0][0];
    expect(calledWith).toBeDefined();
    // It should have keys we expect
    expect(Object.keys(calledWith)).toEqual(
      expect.arrayContaining(['equity', 'margin_used', 'margin_free', 'margin_level'])
    );
  });
});
