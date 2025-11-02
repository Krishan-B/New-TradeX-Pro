import twelveDataClient from './marketData';
import { useMarketDataStore } from '../store/marketDataStore';
import { supabase } from './supabase';
import {
  updatePositionPnL,
  closePosition,
  checkStopOut,
  executeOrder as executeOrderViaEngine,
} from './tradingEngine';
import {
  calculateEquity,
  calculateMarginLevel,
  calculateFreeMargin,
  calculateProfitLoss,
} from '../utils/calculations';
import { showMarginCallNotification } from '../utils/notifications';

const DEFAULT_LOOP_INTERVAL = 2000; // 2 seconds
let processorInterval: ReturnType<typeof setInterval> | null = null;
let currentUserId: string | null = null;

/**
 * Start background trading processor for a specific user.
 * It will:
 *  - Update position P&L from latest market prices
 *  - Process pending orders (limit/stop)
 *  - Recalculate wallet equity, margin_used/free/level
 *  - Trigger stop-out when margin level <= 50%
 */
export function startTradingProcessor(userId: string, intervalMs = DEFAULT_LOOP_INTERVAL) {
  stopTradingProcessor();
  currentUserId = userId;

  processorInterval = setInterval(async () => {
    try {
      await processUserTick(userId);
    } catch (err) {
      console.error('Trading processor tick error:', err);
    }
  }, intervalMs);

  console.log('Trading processor started for user', userId);
}

export function stopTradingProcessor() {
  if (processorInterval) {
    clearInterval(processorInterval);
    processorInterval = null;
    console.log('Trading processor stopped');
  }
  currentUserId = null;
}

async function processUserTick(userId: string) {
  // 1. Fetch current open positions
  const { data: positions, error: positionsError } = await supabase
    .from('positions')
    .select('*')
    .eq('user_id', userId);

  if (positionsError) {
    console.error('Failed to fetch positions for user', userId, positionsError);
    return;
  }

  // 2. For each position, fetch latest price from marketData store and update P&L
  const marketState = useMarketDataStore.getState();

  for (const pos of positions || []) {
    const priceData = marketState.prices.get(pos.symbol);
    if (!priceData) continue;

    // Use mid price for updates
    const midPrice = (priceData.bid + priceData.ask) / 2;
    await updatePositionPnL(pos.id, midPrice);
  }

  // 3. Process pending orders
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'pending');

  if (ordersError) {
    console.error('Failed to fetch pending orders for user', userId, ordersError);
    return;
  }

  for (const order of orders || []) {
    const priceData = marketState.prices.get(order.symbol);
    if (!priceData) continue;

    const midPrice = (priceData.bid + priceData.ask) / 2;

    // Evaluate trigger conditions based on order type
    let shouldExecute = false;
    let executionPrice = midPrice;

    if (order.order_type === 'limit') {
      if (order.side === 'buy' && midPrice <= order.requested_price) shouldExecute = true;
      if (order.side === 'sell' && midPrice >= order.requested_price) shouldExecute = true;
      executionPrice = order.requested_price;
    } else if (order.order_type === 'stop') {
      if (order.side === 'buy' && midPrice >= order.requested_price) shouldExecute = true;
      if (order.side === 'sell' && midPrice <= order.requested_price) shouldExecute = true;
      // Stop converts to market order; execution price is midPrice plus slippage handled in tradingEngine
      executionPrice = midPrice;
    } else if (order.order_type === 'market') {
      shouldExecute = true;
      executionPrice = midPrice;
    }

    if (shouldExecute) {
      // Execute by using the existing trading engine path which creates positions and updates wallet
      const { success, error, orderId, positionId } = await executeOrderViaEngine(
        userId,
        order.symbol,
        order.order_type,
        order.side,
        Number(order.volume),
        Number(order.leverage),
        order.requested_price,
        order.stop_loss,
        order.take_profit,
        executionPrice
      );

      if (!success) {
        console.error('Failed to execute pending order', order.id, error);
      } else {
        // Mark the original pending order as executed (linking the new order/position)
        await supabase
          .from('orders')
          .update({ status: 'executed', executed_at: new Date().toISOString() })
          .eq('id', order.id);
      }
    }
  }

  // 4. Recalculate wallet metrics
  await recalculateWallet(userId);

  // 5. Check stop-out conditions (this will close positions if margin <= 50%)
  await checkStopOut(userId);
}

async function recalculateWallet(userId: string) {
  try {
    const { data: wallet } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (!wallet) return;

    // Fetch latest positions for equity calculation
    const { data: positions } = await supabase.from('positions').select('*').eq('user_id', userId);

    const equity = calculateEquity(wallet.balance, positions || []);
    const marginUsed = positions
      ? positions.reduce((sum: number, p: any) => sum + (p.margin_required || 0), 0)
      : 0;
    const freeMargin = calculateFreeMargin(equity, marginUsed);
    const marginLevel = marginUsed > 0 ? calculateMarginLevel(equity, marginUsed) : null;

    await supabase
      .from('wallets')
      .update({
        equity,
        margin_used: marginUsed,
        margin_free: freeMargin,
        margin_level: marginLevel,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId);

    // Optionally send a margin call transaction/notification when margin level <= 100 and > 50
    if (marginLevel !== null && marginLevel <= 100 && marginLevel > 50) {
      await supabase.from('transactions').insert({
        user_id: userId,
        type: 'adjustment',
        amount: 0,
        balance_before: wallet.balance,
        balance_after: wallet.balance,
        admin_note: `Margin call: level=${marginLevel.toFixed(2)}%`,
      });
      try {
        // Show in-app notification
        showMarginCallNotification(marginLevel);
      } catch (e) {
        console.warn('Failed to show margin call notification', e);
      }
    }
  } catch (err) {
    console.error('Failed to recalculate wallet for user', userId, err);
  }
}

export async function runProcessorOnce(userId: string) {
  await processUserTick(userId);
}

export default {
  startTradingProcessor,
  stopTradingProcessor,
  runProcessorOnce,
};
