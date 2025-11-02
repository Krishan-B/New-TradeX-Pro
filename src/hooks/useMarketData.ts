import { useEffect, useState, useCallback } from 'react';
import { useMarketDataStore } from '../store/marketDataStore';
import { MarketSymbol, PriceData, OHLCV, TimeFrame } from '../types/market';

interface UseMarketDataProps {
  symbol?: string;
  timeframe?: TimeFrame;
  autoSubscribe?: boolean;
}

interface UseMarketDataResult {
  symbol: string | null;
  price: PriceData | null;
  chartData: OHLCV[] | null;
  symbolInfo: MarketSymbol | null;
  isLoading: boolean;
  error: string | null;
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: TimeFrame) => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
}

export function useMarketData({
  symbol,
  timeframe = '1h',
  autoSubscribe = true,
}: UseMarketDataProps = {}): UseMarketDataResult {
  const {
    symbols,
    prices,
    selectedSymbol,
    chartData,
    isLoading,
    error,
    watchlist,
    selectSymbol,
    setTimeframe: setStoreTimeframe,
    addToWatchlist: addToWatchlistStore,
    removeFromWatchlist: removeFromWatchlistStore,
  } = useMarketDataStore();

  const [currentSymbol, setCurrentSymbol] = useState<string | null>(symbol || selectedSymbol);

  // Get symbol information
  const symbolInfo = currentSymbol ? symbols.find((s) => s.symbol === currentSymbol) || null : null;

  // Get latest price data
  const price = currentSymbol ? prices.get(currentSymbol) || null : null;

  // Get chart data for current symbol and timeframe
  const currentChartData = currentSymbol
    ? chartData.get(`${currentSymbol}_${timeframe}`) || null
    : null;

  // Subscribe to symbol updates when component mounts or symbol changes
  useEffect(() => {
    if (currentSymbol && autoSubscribe) {
      selectSymbol(currentSymbol);
    }
  }, [currentSymbol, autoSubscribe, selectSymbol]);

  // Update timeframe
  const handleSetTimeframe = useCallback(
    (newTimeframe: TimeFrame) => {
      setStoreTimeframe(newTimeframe);
    },
    [setStoreTimeframe]
  );

  // Watchlist management
  const handleAddToWatchlist = useCallback(
    (symbol: string) => {
      addToWatchlistStore(symbol);
    },
    [addToWatchlistStore]
  );

  const handleRemoveFromWatchlist = useCallback(
    (symbol: string) => {
      removeFromWatchlistStore(symbol);
    },
    [removeFromWatchlistStore]
  );

  const isInWatchlist = useCallback((symbol: string) => watchlist.has(symbol), [watchlist]);

  return {
    symbol: currentSymbol,
    price,
    chartData: currentChartData,
    symbolInfo,
    isLoading,
    error,
    setSymbol: setCurrentSymbol,
    setTimeframe: handleSetTimeframe,
    addToWatchlist: handleAddToWatchlist,
    removeFromWatchlist: handleRemoveFromWatchlist,
    isInWatchlist,
  };
}
