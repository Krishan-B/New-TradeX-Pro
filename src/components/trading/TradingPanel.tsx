import { useState } from 'react';
import { Select, NumberInput, Button } from '@mantine/core';
import { useTradingStore } from '../../store/tradingStore';
import { usePortfolioStore } from '../../store/portfolioStore';
import { useMarketDataStore } from '../../store/marketDataStore';
import { SYMBOLS } from '../../config/assets';
import {
  calculateMarginRequired,
  calculatePotentialRisk,
  calculateRiskRewardRatio,
  hasSufficientMargin,
} from '../../utils/calculations';
import { formatCurrency, formatLeverage } from '../../utils/formatting';
import { validateVolume } from '../../utils/validation';

export default function TradingPanel() {
  const {
    selectedSymbol,
    orderType,
    volume,
    leverage,
    stopLoss,
    takeProfit,
    isOrderExecuting,
    setOrderType,
    setVolume,
    setLeverage,
    setStopLoss,
    setTakeProfit,
    executeOrder,
  } = useTradingStore();

  const { marginFree } = usePortfolioStore();
  const { getPrice } = useMarketDataStore();

  const [price, setPrice] = useState<number | undefined>(undefined);

  // Get current market price for selected symbol
  const currentPrice = selectedSymbol ? getPrice(selectedSymbol) : undefined;
  const symbolConfig = selectedSymbol ? SYMBOLS[selectedSymbol] : null;

  // Calculate margin required
  const marginRequired =
    selectedSymbol && currentPrice
      ? calculateMarginRequired(selectedSymbol, volume, currentPrice.bid, leverage)
      : 0;

  const canTrade = hasSufficientMargin(marginRequired, marginFree);

  // Calculate potential risk and reward
  const potentialRisk =
    selectedSymbol && currentPrice && stopLoss
      ? calculatePotentialRisk('buy', volume, currentPrice.bid, stopLoss, selectedSymbol)
      : 0;

  const riskRewardRatio =
    selectedSymbol && currentPrice
      ? calculateRiskRewardRatio(
          'buy',
          volume,
          currentPrice.bid,
          stopLoss || undefined,
          takeProfit || undefined,
          selectedSymbol
        )
      : null;

  // Validation
  const volumeValidation = symbolConfig
    ? validateVolume(volume, symbolConfig.minVolume, symbolConfig.maxVolume)
    : { isValid: true };

  const handleBuy = async () => {
    if (!selectedSymbol || isOrderExecuting) return;

    const { error } = await executeOrder('buy', orderType !== 'market' ? price : undefined);

    if (error) {
      alert(`Order failed: ${error}`);
    } else {
      alert('Order placed successfully!');
    }
  };

  const handleSell = async () => {
    if (!selectedSymbol || isOrderExecuting) return;

    const { error } = await executeOrder('sell', orderType !== 'market' ? price : undefined);

    if (error) {
      alert(`Order failed: ${error}`);
    } else {
      alert('Order placed successfully!');
    }
  };

  if (!selectedSymbol) {
    return (
      <div className="h-full bg-bg-primary border-l border-border-color p-4">
        <h2 className="text-lg font-bold mb-4">Trading Panel</h2>
        <p className="text-text-secondary text-sm">
          Select a symbol from the asset tree to start trading
        </p>
      </div>
    );
  }

  return (
    <div className="h-full bg-bg-primary border-l border-border-color p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">Trading Panel</h2>

      {/* Symbol Display */}
      <div className="mb-4 p-3 bg-bg-secondary rounded border border-border-color">
        <div className="text-xs text-text-secondary mb-1">Symbol</div>
        <div className="font-bold">{selectedSymbol}</div>
        {symbolConfig && (
          <div className="text-xs text-text-secondary mt-1">{symbolConfig.name}</div>
        )}
      </div>

      {/* Current Price */}
      {currentPrice && (
        <div className="mb-4 p-3 bg-bg-secondary rounded border border-border-color">
          <div className="flex justify-between">
            <div>
              <div className="text-xs text-text-secondary">Bid</div>
              <div className="text-success font-mono">{currentPrice.bid.toFixed(5)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-text-secondary">Ask</div>
              <div className="text-danger font-mono">{currentPrice.ask.toFixed(5)}</div>
            </div>
          </div>
        </div>
      )}

      {/* Order Type */}
      <div className="mb-4">
        <label className="text-xs text-text-secondary mb-1 block">Order Type</label>
        <Select
          value={orderType}
          onChange={(value) => setOrderType(value as any)}
          data={[
            { value: 'market', label: 'Market' },
            { value: 'limit', label: 'Limit' },
            { value: 'stop', label: 'Stop' },
          ]}
          className="w-full"
        />
      </div>

      {/* Price (for Limit/Stop orders) */}
      {orderType !== 'market' && (
        <div className="mb-4">
          <label className="text-xs text-text-secondary mb-1 block">Price</label>
          <NumberInput
            value={price}
            onChange={(value) => setPrice(value as number)}
            decimalScale={5}
            placeholder="Enter price"
            className="w-full"
          />
        </div>
      )}

      {/* Volume */}
      <div className="mb-4">
        <label className="text-xs text-text-secondary mb-1 block">
          Volume (lots)
          {symbolConfig && (
            <span className="ml-2 text-xs">
              Min: {symbolConfig.minVolume} / Max: {symbolConfig.maxVolume}
            </span>
          )}
        </label>
        <NumberInput
          value={volume}
          onChange={(value) => setVolume(value as number)}
          decimalScale={2}
          step={0.01}
          min={symbolConfig?.minVolume || 0.01}
          max={symbolConfig?.maxVolume || 100}
          className="w-full"
          error={!volumeValidation.isValid ? volumeValidation.error : undefined}
        />
      </div>

      {/* Leverage */}
      <div className="mb-4">
        <label className="text-xs text-text-secondary mb-1 block">Leverage</label>
        <Select
          value={leverage.toString()}
          onChange={(value) => setLeverage(parseInt(value!))}
          data={
            symbolConfig
              ? symbolConfig.leverageOptions.map((lev: number) => ({
                  value: lev.toString(),
                  label: formatLeverage(lev),
                }))
              : []
          }
          className="w-full"
        />
      </div>

      {/* Stop Loss */}
      <div className="mb-4">
        <label className="text-xs text-text-secondary mb-1 block">Stop Loss (optional)</label>
        <NumberInput
          value={stopLoss || ''}
          onChange={(value) => setStopLoss((value as number) || null)}
          decimalScale={5}
          placeholder="Enter stop loss"
          className="w-full"
        />
      </div>

      {/* Take Profit */}
      <div className="mb-4">
        <label className="text-xs text-text-secondary mb-1 block">Take Profit (optional)</label>
        <NumberInput
          value={takeProfit || ''}
          onChange={(value) => setTakeProfit((value as number) || null)}
          decimalScale={5}
          placeholder="Enter take profit"
          className="w-full"
        />
      </div>

      {/* Calculation Display */}
      <div className="mb-4 p-3 bg-bg-secondary rounded border border-border-color text-sm">
        <div className="flex justify-between mb-2">
          <span className="text-text-secondary">Margin Required:</span>
          <span className="font-bold">{formatCurrency(marginRequired)}</span>
        </div>
        {potentialRisk > 0 && (
          <div className="flex justify-between mb-2">
            <span className="text-text-secondary">Potential Risk:</span>
            <span className="font-bold text-danger">{formatCurrency(potentialRisk)}</span>
          </div>
        )}
        {riskRewardRatio && (
          <div className="flex justify-between">
            <span className="text-text-secondary">Risk/Reward Ratio:</span>
            <span className="font-bold">1:{riskRewardRatio.toFixed(2)}</span>
          </div>
        )}
      </div>

      {/* Insufficient Margin Warning */}
      {!canTrade && (
        <div className="mb-4 p-3 bg-danger/10 border border-danger rounded text-sm">
          <p className="text-danger font-bold">Insufficient Margin</p>
          <p className="text-text-secondary text-xs mt-1">
            Required: {formatCurrency(marginRequired)} / Available: {formatCurrency(marginFree)}
          </p>
        </div>
      )}

      {/* Trading Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <Button
          onClick={handleBuy}
          disabled={!canTrade || isOrderExecuting || !volumeValidation.isValid}
          className="bg-success hover:bg-success/80 text-white font-bold h-12 uppercase"
          loading={isOrderExecuting}
        >
          Buy
        </Button>
        <Button
          onClick={handleSell}
          disabled={!canTrade || isOrderExecuting || !volumeValidation.isValid}
          className="bg-danger hover:bg-danger/80 text-white font-bold h-12 uppercase"
          loading={isOrderExecuting}
        >
          Sell
        </Button>
      </div>

      {/* Trading Hours Info */}
      {symbolConfig && (
        <div className="mt-4 p-2 bg-bg-secondary rounded text-xs text-text-secondary text-center">
          Trading Hours: {symbolConfig.tradingHours}
        </div>
      )}
    </div>
  );
}
