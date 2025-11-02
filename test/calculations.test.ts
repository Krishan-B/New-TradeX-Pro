import {
  calculateMarginRequired,
  calculateProfitLoss,
  calculateEquity,
  calculateMarginLevel,
  calculateFreeMargin,
  calculateBidAsk,
  calculatePipDistance,
  shouldClosePosition,
} from '../src/utils/calculations';

describe('calculations utils', () => {
  test('calculateMarginRequired - forex', () => {
    const margin = calculateMarginRequired('EURUSD', 1, 1.1, 100);
    // For EURUSD contractSize 100000: (1 * 100000 * 1.1) / 100 = 1100
    expect(margin).toBeCloseTo(1100);
  });

  test('calculateProfitLoss - buy', () => {
    const pnl = calculateProfitLoss('buy', 1, 1.1, 1.2, 'EURUSD');
    // (1.2 - 1.1) * 1 * 100000 = 10000
    expect(pnl).toBeCloseTo(10000);
  });

  test('calculateEquity and free/margin level', () => {
    const positions: any[] = [
      { id: 'p1', profit_loss: 100 },
      { id: 'p2', profit_loss: -50 },
    ];

    const balance = 1000;
    const equity = calculateEquity(balance, positions);
    expect(equity).toBe(1050);

    const marginUsed = 200;
    const free = calculateFreeMargin(equity, marginUsed);
    expect(free).toBe(850);

    const level = calculateMarginLevel(equity, marginUsed);
    expect(level).toBeCloseTo((1050 / 200) * 100);
  });

  test('calculateBidAsk and pip distance', () => {
    const mid = 1.2345;
    const { bid, ask, spread } = calculateBidAsk('EURUSD', mid);
    expect(ask - bid).toBeCloseTo(spread);

    const pips = calculatePipDistance('EURUSD', 1.2, 1.205);
    // pipSize for EURUSD is 0.0001 -> distance 0.005 / 0.0001 = 50 pips
    expect(pips).toBeCloseTo(50);
  });

  test('shouldClosePosition - stop loss & take profit', () => {
    const buyPos: any = {
      side: 'buy',
      stop_loss: 1.1,
      take_profit: 1.3,
    };

    const res1 = shouldClosePosition(buyPos, 1.05);
    expect(res1.shouldClose).toBe(true);
    expect(res1.reason).toBe('stop_loss');

    const res2 = shouldClosePosition(buyPos, 1.35);
    expect(res2.shouldClose).toBe(true);
    expect(res2.reason).toBe('take_profit');
  });
});
