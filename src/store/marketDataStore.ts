import { create } from 'zustand';
import { PriceData, OHLCV, ConnectionStatus, TimeFrame } from '../types/market';
import { DEFAULT_WATCHLIST } from '../config/assets';
import { calculateBidAsk } from '../utils/calculations';

interface MarketDataState {
  prices: Map<string, PriceData>;
  chartData: Map<string, OHLCV[]>;
  watchlist: string[];
  connectionStatus: ConnectionStatus;
  lastUpdate: number;
  ws: WebSocket | null;

  // Actions
  connectWebSocket: () => void;
  disconnectWebSocket: () => void;
  subscribeToSymbol: (symbol: string) => void;
  unsubscribeFromSymbol: (symbol: string) => void;
  updatePrice: (symbol: string, price: number) => void;
  fetchChartData: (symbol: string, interval: TimeFrame) => Promise<void>;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  initializeWatchlist: () => void;
  getPrice: (symbol: string) => PriceData | undefined;
}

export const useMarketDataStore = create<MarketDataState>((set, get) => ({
  prices: new Map<string, PriceData>(),
  chartData: new Map<string, OHLCV[]>(),
  watchlist: [...DEFAULT_WATCHLIST],
  connectionStatus: 'disconnected',
  lastUpdate: Date.now(),
  ws: null,

  connectWebSocket: () => {
    const { ws, watchlist } = get();

    // Close existing connection if any
    if (ws) {
      ws.close();
    }

    const apiKey = import.meta.env.VITE_TWELVE_DATA_API_KEY;

    if (!apiKey) {
      console.warn('Twelve Data API key not configured. Market data disabled.');
      return;
    }

    try {
      const websocket = new WebSocket(`wss://ws.twelvedata.com/v1/quotes/price?apikey=${apiKey}`);

      websocket.onopen = () => {
        console.log('WebSocket connected');
        set({ connectionStatus: 'connected', ws: websocket });

        // Subscribe to watchlist symbols
        const subscribeMessage = {
          action: 'subscribe',
          params: {
            symbols: watchlist.join(','),
          },
        };

        websocket.send(JSON.stringify(subscribeMessage));
      };

      websocket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.event === 'price') {
            const symbol = data.symbol;
            const price = parseFloat(data.price);

            get().updatePrice(symbol, price);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      websocket.onerror = (error) => {
        console.error('WebSocket error:', error);
        set({ connectionStatus: 'disconnected' });
      };

      websocket.onclose = () => {
        console.log('WebSocket closed');
        set({ connectionStatus: 'disconnected', ws: null });

        // Attempt reconnect after 5 seconds
        setTimeout(() => {
          if (get().connectionStatus === 'disconnected') {
            console.log('Attempting to reconnect...');
            get().connectWebSocket();
          }
        }, 5000);
      };
    } catch (error) {
      console.error('Failed to connect WebSocket:', error);
      set({ connectionStatus: 'disconnected' });
    }
  },

  disconnectWebSocket: () => {
    const { ws } = get();
    if (ws) {
      ws.close();
      set({ ws: null, connectionStatus: 'disconnected' });
    }
  },

  subscribeToSymbol: (symbol: string) => {
    const { ws, watchlist } = get();

    if (!watchlist.includes(symbol)) {
      set({ watchlist: [...watchlist, symbol] });
    }

    if (ws && ws.readyState === WebSocket.OPEN) {
      const subscribeMessage = {
        action: 'subscribe',
        params: {
          symbols: symbol,
        },
      };

      ws.send(JSON.stringify(subscribeMessage));
    }
  },

  unsubscribeFromSymbol: (symbol: string) => {
    const { ws, watchlist } = get();

    set({ watchlist: watchlist.filter((s) => s !== symbol) });

    if (ws && ws.readyState === WebSocket.OPEN) {
      const unsubscribeMessage = {
        action: 'unsubscribe',
        params: {
          symbols: symbol,
        },
      };

      ws.send(JSON.stringify(unsubscribeMessage));
    }
  },

  updatePrice: (symbol: string, midPrice: number) => {
    const { prices } = get();

    // Calculate bid/ask with spread
    const { bid, ask, spread } = calculateBidAsk(symbol, midPrice);

    // Get previous price for change calculation
    const previousPrice = prices.get(symbol);
    let change = 0;
    let changePercent = 0;

    if (previousPrice) {
      change = midPrice - previousPrice.bid;
      changePercent = (change / previousPrice.bid) * 100;
    }

    const priceData: PriceData = {
      symbol,
      bid,
      ask,
      spread,
      change,
      changePercent,
      timestamp: Date.now(),
    };

    const newPrices = new Map(prices);
    newPrices.set(symbol, priceData);

    set({ prices: newPrices, lastUpdate: Date.now() });
  },

  fetchChartData: async (symbol: string, interval: TimeFrame) => {
    const apiKey = import.meta.env.VITE_TWELVE_DATA_API_KEY;

    if (!apiKey) {
      console.warn('Twelve Data API key not configured');
      return;
    }

    try {
      // Map our TimeFrame to Twelve Data interval
      const intervalMap: Record<TimeFrame, string> = {
        '1min': '1min',
        '5min': '5min',
        '15min': '15min',
        '30min': '30min',
        '1h': '1h',
        '4h': '4h',
        '1day': '1day',
        '1week': '1week',
      };

      const response = await fetch(
        `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${intervalMap[interval]}&outputsize=300&apikey=${apiKey}`
      );

      const data = await response.json();

      if (data.values && Array.isArray(data.values)) {
        const ohlcvData: OHLCV[] = data.values
          .map((item: any) => ({
            time: new Date(item.datetime).getTime() / 1000, // Convert to Unix timestamp
            open: parseFloat(item.open),
            high: parseFloat(item.high),
            low: parseFloat(item.low),
            close: parseFloat(item.close),
            volume: parseFloat(item.volume || 0),
          }))
          .reverse(); // Reverse to get chronological order

        const { chartData } = get();
        const newChartData = new Map(chartData);
        newChartData.set(`${symbol}_${interval}`, ohlcvData);

        set({ chartData: newChartData });
      }
    } catch (error) {
      console.error('Failed to fetch chart data:', error);
    }
  },

  addToWatchlist: (symbol: string) => {
    const { watchlist } = get();
    if (!watchlist.includes(symbol)) {
      set({ watchlist: [...watchlist, symbol] });
      get().subscribeToSymbol(symbol);

      // Save to localStorage
      localStorage.setItem('tradex_watchlist', JSON.stringify([...watchlist, symbol]));
    }
  },

  removeFromWatchlist: (symbol: string) => {
    const { watchlist } = get();
    const newWatchlist = watchlist.filter((s) => s !== symbol);
    set({ watchlist: newWatchlist });
    get().unsubscribeFromSymbol(symbol);

    // Save to localStorage
    localStorage.setItem('tradex_watchlist', JSON.stringify(newWatchlist));
  },

  initializeWatchlist: () => {
    // Load watchlist from localStorage
    const stored = localStorage.getItem('tradex_watchlist');
    if (stored) {
      try {
        const watchlist = JSON.parse(stored);
        set({ watchlist });
      } catch (error) {
        console.error('Failed to parse stored watchlist');
      }
    }
  },

  getPrice: (symbol: string) => {
    return get().prices.get(symbol);
  },
}));
