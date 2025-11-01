import { Position, AssetClass, OrderSide } from '../types/trading';
import { SYMBOLS } from '../config/assets';
import { SLIPPAGE_RANGES } from '../config/constants';

/**
 * Calculate margin required for a position
 * Formula varies by asset class as per planning.md
 */
export function calculateMarginRequired(
  symbol: string,
  volume: number,
  entryPrice: number,
  leverage: number
): number {
  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig) return 0;

  const { assetClass, contractSize } = symbolConfig;

  let marginRequired = 0;

  switch (assetClass) {
    case 'forex':
      // Forex: (Volume in lots × Contract Size × Entry Price) / Leverage
      marginRequired = (volume * contractSize * entryPrice) / leverage;
      break;

    case 'stocks':
      // Stocks: (Volume × Entry Price) / Leverage
      marginRequired = (volume * entryPrice) / leverage;
      break;

    case 'crypto':
      // Crypto: (Volume × Entry Price) / Leverage
      marginRequired = (volume * entryPrice) / leverage;
      break;

    case 'indices': {
      // Indices: (Volume × Point Value × Entry Price) / Leverage
      // Point value is typically 1 for most indices
      const pointValue = 1;
      marginRequired = (volume * pointValue * entryPrice) / leverage;
      break;
    }

    case 'commodities':
      // Commodities: (Volume × Contract Size × Entry Price) / Leverage
      marginRequired = (volume * contractSize * entryPrice) / leverage;
      break;
  }

  return marginRequired;
}

/**
 * Calculate P&L for a position
 * Buy Position: (Current Price - Entry Price) × Volume × Contract Size - Commission - Swap
 * Sell Position: (Entry Price - Current Price) × Volume × Contract Size - Commission - Swap
 */
export function calculateProfitLoss(
  side: OrderSide,
  volume: number,
  entryPrice: number,
  currentPrice: number,
  symbol: string,
  commission = 0,
  swapFee = 0
): number {
  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig) return 0;

  const { contractSize } = symbolConfig;

  let priceDifference = 0;
  if (side === 'buy') {
    priceDifference = currentPrice - entryPrice;
  } else {
    priceDifference = entryPrice - currentPrice;
  }

  const profitLoss = priceDifference * volume * contractSize - commission - swapFee;

  return profitLoss;
}

/**
 * Calculate equity (balance + floating P&L from all positions)
 */
export function calculateEquity(balance: number, positions: Position[]): number {
  const floatingPnL = positions.reduce((sum, pos) => sum + pos.profit_loss, 0);
  return balance + floatingPnL;
}

/**
 * Calculate margin level
 * Margin Level = (Equity / Margin Used) × 100
 * Returns null if margin used is 0
 */
export function calculateMarginLevel(equity: number, marginUsed: number): number | null {
  if (marginUsed === 0) return null;
  return (equity / marginUsed) * 100;
}

/**
 * Calculate free margin
 * Free Margin = Equity - Margin Used
 */
export function calculateFreeMargin(equity: number, marginUsed: number): number {
  return equity - marginUsed;
}

/**
 * Calculate slippage for order execution
 * Returns slippage amount (positive or negative)
 */
export function calculateSlippage(assetClass: AssetClass, price: number, side: OrderSide): number {
  const range = SLIPPAGE_RANGES[assetClass];
  // Random slippage within range
  const slippagePercent = range.min + Math.random() * (range.max - range.min);
  const slippageAmount = price * slippagePercent;

  // Slippage is always unfavorable
  // Buy orders slip up, sell orders slip down
  return side === 'buy' ? slippageAmount : -slippageAmount;
}

/**
 * Calculate spread for a symbol
 * Returns ask - bid
 */
export function calculateSpread(symbol: string, price: number): number {
  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig || !symbolConfig.spreadPercent) return 0;

  return price * symbolConfig.spreadPercent;
}

/**
 * Calculate bid and ask prices from mid price
 */
export function calculateBidAsk(
  symbol: string,
  midPrice: number
): { bid: number; ask: number; spread: number } {
  const spread = calculateSpread(symbol, midPrice);
  const halfSpread = spread / 2;

  return {
    bid: midPrice - halfSpread,
    ask: midPrice + halfSpread,
    spread,
  };
}

/**
 * Calculate potential risk if stop loss is hit
 */
export function calculatePotentialRisk(
  side: OrderSide,
  volume: number,
  entryPrice: number,
  stopLoss: number | undefined,
  symbol: string
): number {
  if (!stopLoss) return 0;

  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig) return 0;

  const { contractSize } = symbolConfig;

  let priceDifference = 0;
  if (side === 'buy') {
    priceDifference = entryPrice - stopLoss;
  } else {
    priceDifference = stopLoss - entryPrice;
  }

  return Math.abs(priceDifference * volume * contractSize);
}

/**
 * Calculate potential profit if take profit is hit
 */
export function calculatePotentialProfit(
  side: OrderSide,
  volume: number,
  entryPrice: number,
  takeProfit: number | undefined,
  symbol: string
): number {
  if (!takeProfit) return 0;

  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig) return 0;

  const { contractSize } = symbolConfig;

  let priceDifference = 0;
  if (side === 'buy') {
    priceDifference = takeProfit - entryPrice;
  } else {
    priceDifference = entryPrice - takeProfit;
  }

  return priceDifference * volume * contractSize;
}

/**
 * Calculate risk/reward ratio
 * Returns null if either SL or TP is not set
 */
export function calculateRiskRewardRatio(
  side: OrderSide,
  volume: number,
  entryPrice: number,
  stopLoss: number | undefined,
  takeProfit: number | undefined,
  symbol: string
): number | null {
  if (!stopLoss || !takeProfit) return null;

  const risk = calculatePotentialRisk(side, volume, entryPrice, stopLoss, symbol);
  const reward = calculatePotentialProfit(side, volume, entryPrice, takeProfit, symbol);

  if (risk === 0) return null;

  return reward / risk;
}

/**
 * Calculate distance in pips/points between two prices
 */
export function calculatePipDistance(symbol: string, price1: number, price2: number): number {
  const symbolConfig = SYMBOLS[symbol];
  if (!symbolConfig) return 0;

  const { pipSize } = symbolConfig;
  return Math.abs(price1 - price2) / pipSize;
}

/**
 * Validate if user has sufficient margin for a trade
 */
export function hasSufficientMargin(requiredMargin: number, freeMargin: number): boolean {
  return freeMargin >= requiredMargin;
}

/**
 * Check if position should be automatically closed (stop-out or TP/SL hit)
 */
export function shouldClosePosition(
  position: Position,
  currentPrice: number
): { shouldClose: boolean; reason: 'stop_loss' | 'take_profit' | null } {
  // Check stop loss
  if (position.stop_loss !== null) {
    if (
      (position.side === 'buy' && currentPrice <= position.stop_loss) ||
      (position.side === 'sell' && currentPrice >= position.stop_loss)
    ) {
      return { shouldClose: true, reason: 'stop_loss' };
    }
  }

  // Check take profit
  if (position.take_profit !== null) {
    if (
      (position.side === 'buy' && currentPrice >= position.take_profit) ||
      (position.side === 'sell' && currentPrice <= position.take_profit)
    ) {
      return { shouldClose: true, reason: 'take_profit' };
    }
  }

  return { shouldClose: false, reason: null };
}
