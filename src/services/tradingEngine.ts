import { supabase } from './supabase';
import { OrderSide, OrderType } from '../types/trading';
import { SYMBOLS } from '../config/assets';
import {
  calculateMarginRequired,
  calculateSlippage,
  calculateProfitLoss,
  hasSufficientMargin,
  shouldClosePosition,
} from '../utils/calculations';
import { showStopOutNotification } from '../utils/notifications';
// No-op placeholder to ensure file context — will modify further
import {
  ORDER_EXECUTION_DELAY_MIN,
  ORDER_EXECUTION_DELAY_MAX,
  DEFAULT_BALANCE,
} from '../config/constants';

/**
 * Trading Engine Service
 * Handles order execution, position management, and P&L calculations
 */

/**
 * Execute a market/limit/stop order
 */
export async function executeOrder(
  userId: string,
  symbol: string,
  orderType: OrderType,
  side: OrderSide,
  volume: number,
  leverage: number,
  requestedPrice: number | null,
  stopLoss: number | null,
  takeProfit: number | null,
  currentMarketPrice: number
): Promise<{ success: boolean; error?: string; orderId?: string; positionId?: string }> {
  try {
    const symbolConfig = SYMBOLS[symbol];
    if (!symbolConfig) {
      return { success: false, error: 'Invalid symbol' };
    }

    // Validate volume
    if (volume < symbolConfig.minVolume || volume > symbolConfig.maxVolume) {
      return {
        success: false,
        error: `Volume must be between ${symbolConfig.minVolume} and ${symbolConfig.maxVolume} lots`,
      };
    }

    // Get user's wallet
    const { data: wallet, error: walletError } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (walletError || !wallet) {
      return { success: false, error: 'Wallet not found' };
    }

    // Calculate margin required
    const marginRequired = calculateMarginRequired(symbol, volume, currentMarketPrice, leverage);

    // Check if user has sufficient margin
    if (!hasSufficientMargin(marginRequired, wallet.margin_free)) {
      return {
        success: false,
        error: `Insufficient margin. Required: $${marginRequired.toFixed(
          2
        )}, Available: $${wallet.margin_free.toFixed(2)}`,
      };
    }

    // Simulate execution delay
    const executionDelay =
      Math.random() * (ORDER_EXECUTION_DELAY_MAX - ORDER_EXECUTION_DELAY_MIN) +
      ORDER_EXECUTION_DELAY_MIN;
    await new Promise((resolve) => setTimeout(resolve, executionDelay));

    // Calculate execution price with slippage
    let executionPrice = currentMarketPrice;
    if (orderType === 'market') {
      const slippage = calculateSlippage(symbolConfig.assetClass, currentMarketPrice, side);
      executionPrice = currentMarketPrice + slippage;
    } else if (orderType === 'limit') {
      // Limit orders execute at exact limit price or better
      executionPrice = requestedPrice!;
    } else if (orderType === 'stop') {
      // Stop orders convert to market orders, apply slippage
      const slippage = calculateSlippage(symbolConfig.assetClass, currentMarketPrice, side);
      executionPrice = currentMarketPrice + slippage;
    }

    // Create order record
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        symbol,
        asset_class: symbolConfig.assetClass,
        order_type: orderType,
        side,
        volume,
        requested_price: requestedPrice,
        executed_price: executionPrice,
        stop_loss: stopLoss,
        take_profit: takeProfit,
        leverage,
        status: 'executed',
        executed_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (orderError || !order) {
      return { success: false, error: 'Failed to create order' };
    }

    // Create position
    const { data: position, error: positionError } = await supabase
      .from('positions')
      .insert({
        user_id: userId,
        symbol,
        asset_class: symbolConfig.assetClass,
        side,
        volume,
        entry_price: executionPrice,
        current_price: executionPrice,
        stop_loss: stopLoss,
        take_profit: takeProfit,
        leverage,
        margin_required: marginRequired,
        profit_loss: 0,
        swap_fee: 0,
        commission: 0,
      })
      .select()
      .single();

    if (positionError || !position) {
      return { success: false, error: 'Failed to create position' };
    }

    // Update order with position_id
    await supabase.from('orders').update({ position_id: position.id }).eq('id', order.id);

    // Update wallet margin
    await supabase
      .from('wallets')
      .update({
        margin_used: wallet.margin_used + marginRequired,
        margin_free: wallet.margin_free - marginRequired,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId);

    return {
      success: true,
      orderId: order.id,
      positionId: position.id,
    };
  } catch (error: any) {
    console.error('Order execution error:', error);
    return { success: false, error: error.message || 'Order execution failed' };
  }
}

/**
 * Close an open position
 */
export async function closePosition(
  positionId: string,
  currentMarketPrice: number
): Promise<{ success: boolean; error?: string }> {
  try {
    // Get position
    const { data: position, error: positionError } = await supabase
      .from('positions')
      .select('*')
      .eq('id', positionId)
      .single();

    if (positionError || !position) {
      return { success: false, error: 'Position not found' };
    }

    // Calculate final P&L
    const finalPnL = calculateProfitLoss(
      position.side,
      position.volume,
      position.entry_price,
      currentMarketPrice,
      position.symbol,
      position.commission,
      position.swap_fee
    );

    // Get user's wallet
    const { data: wallet, error: walletError } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', position.user_id)
      .single();

    if (walletError || !wallet) {
      return { success: false, error: 'Wallet not found' };
    }

    // Update balance
    const newBalance = wallet.balance + finalPnL;

    // Update wallet
    await supabase
      .from('wallets')
      .update({
        balance: newBalance,
        margin_used: wallet.margin_used - position.margin_required,
        margin_free: wallet.margin_free + position.margin_required,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', position.user_id);

    // Create transaction record
    await supabase.from('transactions').insert({
      user_id: position.user_id,
      type: finalPnL >= 0 ? 'trade_profit' : 'trade_loss',
      amount: finalPnL,
      balance_before: wallet.balance,
      balance_after: newBalance,
      reference_id: positionId,
    });

    // Delete position
    await supabase.from('positions').delete().eq('id', positionId);

    return { success: true };
  } catch (error: any) {
    console.error('Close position error:', error);
    return { success: false, error: error.message || 'Failed to close position' };
  }
}

/**
 * Update position's current price and P&L
 */
export async function updatePositionPnL(
  positionId: string,
  currentPrice: number
): Promise<{ success: boolean; profitLoss?: number }> {
  try {
    const { data: position, error } = await supabase
      .from('positions')
      .select('*')
      .eq('id', positionId)
      .single();

    if (error || !position) {
      return { success: false };
    }

    const profitLoss = calculateProfitLoss(
      position.side,
      position.volume,
      position.entry_price,
      currentPrice,
      position.symbol,
      position.commission,
      position.swap_fee
    );

    await supabase
      .from('positions')
      .update({
        current_price: currentPrice,
        profit_loss: profitLoss,
        updated_at: new Date().toISOString(),
      })
      .eq('id', positionId);

    // Check if position should be closed (SL/TP hit)
    const { shouldClose } = shouldClosePosition(
      { ...position, current_price: currentPrice },
      currentPrice
    );

    if (shouldClose) {
      await closePosition(positionId, currentPrice);
    }

    return { success: true, profitLoss };
  } catch (error) {
    console.error('Update position P&L error:', error);
    return { success: false };
  }
}

/**
 * Check and execute stop-out if margin level is below threshold
 */
export async function checkStopOut(userId: string): Promise<void> {
  try {
    const { data: wallet } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (!wallet || wallet.margin_level === null || wallet.margin_level > 50) {
      return;
    }

    // Get all open positions sorted by loss (most losing first)
    const { data: positions } = await supabase
      .from('positions')
      .select('*')
      .eq('user_id', userId)
      .order('profit_loss', { ascending: true });

    if (!positions || positions.length === 0) {
      return;
    }

    // Close positions one by one until margin level > 50%
    let closedCount = 0;
    for (const position of positions) {
      const { data: currentWallet } = await supabase
        .from('wallets')
        .select('margin_level')
        .eq('user_id', userId)
        .single();

      if (currentWallet && currentWallet.margin_level && currentWallet.margin_level > 50) {
        break;
      }

      // Close position at current price
      await closePosition(position.id, position.current_price);
      closedCount += 1;

      // Log stop-out transaction
      await supabase.from('transactions').insert({
        user_id: userId,
        type: 'stop_out',
        amount: position.profit_loss,
        balance_before: wallet.balance,
        balance_after: wallet.balance + position.profit_loss,
        reference_id: position.id,
        admin_note: 'Automatic stop-out due to low margin level',
      });
    }

    // Notify user if any positions were closed by stop-out
    if (closedCount > 0) {
      try {
        showStopOutNotification(closedCount);
      } catch (e) {
        console.warn('Failed to show stop-out notification', e);
      }
    }
  } catch (error) {
    console.error('Stop-out check error:', error);
  }
}

/**
 * Initialize wallet for new user
 */
export async function initializeWallet(
  userId: string,
  initialBalance: number = DEFAULT_BALANCE
): Promise<void> {
  try {
    const { data, error } = await supabase
      .from('wallets')
      .insert({
        user_id: userId,
        balance: initialBalance,
        equity: initialBalance,
        margin_used: 0,
        margin_free: initialBalance,
        margin_level: null,
        currency: 'USD',
      })
      .select()
      .single();

    if (error) {
      console.error('Failed to initialize wallet:', error);
    }

    // Create initial transaction record
    if (data) {
      await supabase.from('transactions').insert({
        user_id: userId,
        type: 'admin_credit',
        amount: initialBalance,
        balance_before: 0,
        balance_after: initialBalance,
        admin_note: 'Initial account funding',
      });
    }
  } catch (error) {
    console.error('Initialize wallet error:', error);
  }
}
