import { useEffect } from 'react';
import { useMarketDataStore } from '../../store/marketDataStore';
import { useTradingStore } from '../../store/tradingStore';
import { formatPrice, formatPercent } from '../../utils/formatting';

export default function MarketWatch() {
  const { watchlist, prices, connectWebSocket, disconnectWebSocket, connectionStatus } =
    useMarketDataStore();
  const { selectSymbol } = useTradingStore();

  useEffect(() => {
    // Connect to market data on mount
    connectWebSocket();

    // Disconnect on unmount
    return () => {
      disconnectWebSocket();
    };
  }, [connectWebSocket, disconnectWebSocket]);

  const handleSymbolClick = (symbol: string) => {
    selectSymbol(symbol);
  };

  return (
    <div className="bg-bg-primary border-b border-border-color">
      {/* Header */}
      <div className="px-4 py-2 border-b border-border-color flex items-center justify-between">
        <h3 className="font-bold">Market Watch</h3>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected'
                ? 'bg-success'
                : connectionStatus === 'reconnecting'
                ? 'bg-warning animate-pulse'
                : 'bg-danger'
            }`}
          />
          <span className="text-xs text-text-secondary capitalize">{connectionStatus}</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-bg-secondary text-text-secondary text-xs">
            <tr>
              <th className="px-4 py-2 text-left font-semibold">Symbol</th>
              <th className="px-4 py-2 text-right font-semibold">Bid</th>
              <th className="px-4 py-2 text-right font-semibold">Ask</th>
              <th className="px-4 py-2 text-right font-semibold">Spread</th>
              <th className="px-4 py-2 text-right font-semibold">Change</th>
            </tr>
          </thead>
          <tbody>
            {watchlist.map((symbol) => {
              const priceData = prices.get(symbol);

              return (
                <tr
                  key={symbol}
                  onClick={() => handleSymbolClick(symbol)}
                  className="border-b border-border-color hover:bg-bg-secondary cursor-pointer transition"
                >
                  <td className="px-4 py-2 font-bold">{symbol}</td>
                  <td className="px-4 py-2 text-right font-mono text-success">
                    {priceData ? formatPrice(priceData.bid) : '—'}
                  </td>
                  <td className="px-4 py-2 text-right font-mono text-danger">
                    {priceData ? formatPrice(priceData.ask) : '—'}
                  </td>
                  <td className="px-4 py-2 text-right font-mono text-text-secondary">
                    {priceData ? priceData.spread.toFixed(5) : '—'}
                  </td>
                  <td
                    className={`px-4 py-2 text-right font-mono ${
                      priceData && priceData.changePercent > 0
                        ? 'text-success'
                        : priceData && priceData.changePercent < 0
                        ? 'text-danger'
                        : 'text-text-secondary'
                    }`}
                  >
                    {priceData ? formatPercent(priceData.changePercent) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {watchlist.length === 0 && (
        <div className="px-4 py-8 text-center text-text-secondary text-sm">
          No symbols in watchlist. Add symbols from the asset tree.
        </div>
      )}
    </div>
  );
}
