export interface PriceData {
  symbol: string;
  bid: number;
  ask: number;
  spread: number;
  change: number;
  changePercent: number;
  timestamp: number;
}

export interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type ChartType = 'line' | 'area' | 'candlestick' | 'bar';
export type TimeFrame = '1min' | '5min' | '15min' | '30min' | '1h' | '4h' | '1day' | '1week';

export interface ChartConfig {
  symbol: string;
  type: ChartType;
  timeframe: TimeFrame;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'reconnecting';

export interface MarketDataState {
  prices: Map<string, PriceData>;
  chartData: Map<string, OHLCV[]>;
  watchlist: string[];
  connectionStatus: ConnectionStatus;
  lastUpdate: number;
}

export interface TwelveDataQuote {
  symbol: string;
  price: number;
  timestamp: number;
}

export interface TwelveDataTimeSeries {
  values: {
    datetime: string;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }[];
}
