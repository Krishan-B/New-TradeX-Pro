import { useEffect } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { useTradingStore } from '../../store/tradingStore';
import {
  formatCurrency,
  formatMarginLevelWithColor,
  formatPnLWithColor,
} from '../../utils/formatting';
import { MARGIN_CALL_LEVEL } from '../../config/constants';

export default function PortfolioFooter() {
  const {
    balance,
    equity,
    marginUsed,
    marginFree,
    marginLevel,
    floatingPnL,
    fetchWallet,
    updateWallet,
  } = usePortfolioStore();

  const { openPositions } = useTradingStore();

  useEffect(() => {
    // Fetch wallet on mount
    fetchWallet();
  }, [fetchWallet]);

  useEffect(() => {
    // Update wallet calculations when positions change
    updateWallet(openPositions);
  }, [openPositions, updateWallet]);

  const marginLevelFormatted = formatMarginLevelWithColor(marginLevel);
  const pnlFormatted = formatPnLWithColor(floatingPnL);

  return (
    <div className="bg-bg-tertiary border-t-2 border-border-color px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Balance */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Balance</span>
          <span className="text-lg font-bold text-text-primary">{formatCurrency(balance)}</span>
        </div>

        {/* Equity */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Equity</span>
          <span className="text-lg font-bold text-text-primary">{formatCurrency(equity)}</span>
        </div>

        {/* Margin Used */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Margin Used</span>
          <span className="text-lg font-bold text-text-primary">{formatCurrency(marginUsed)}</span>
        </div>

        {/* Free Margin */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Free Margin</span>
          <span className="text-lg font-bold text-text-primary">{formatCurrency(marginFree)}</span>
        </div>

        {/* Margin Level */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Margin Level</span>
          <span
            className={`text-lg font-bold ${
              marginLevelFormatted.color === 'success'
                ? 'text-success'
                : marginLevelFormatted.color === 'warning'
                ? 'text-warning'
                : 'text-danger'
            }`}
          >
            {marginLevelFormatted.formatted}
          </span>
        </div>

        {/* Floating P&L */}
        <div className="flex flex-col">
          <span className="text-xs text-text-secondary uppercase tracking-wide">Floating P&L</span>
          <span
            className={`text-lg font-bold ${
              pnlFormatted.color === 'success'
                ? 'text-success'
                : pnlFormatted.color === 'danger'
                ? 'text-danger'
                : 'text-text-secondary'
            }`}
          >
            {pnlFormatted.sign}
            {pnlFormatted.formatted}
          </span>
        </div>
      </div>

      {/* Margin Call Warning */}
      {marginLevel !== null && marginLevel <= MARGIN_CALL_LEVEL && (
        <div className="mt-4 p-3 bg-danger rounded flex items-center gap-3 animate-pulse">
          <div className="text-2xl">⚠️</div>
          <div className="flex-1">
            <div className="font-bold text-white">MARGIN CALL</div>
            <div className="text-sm text-white/90">
              Your margin level is below {MARGIN_CALL_LEVEL}%. Close positions or your account will
              be automatically stopped out at 50%.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
