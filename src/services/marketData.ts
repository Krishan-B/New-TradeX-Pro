import axios from 'axios';
import {
  MarketSymbol,
  PriceData,
  OHLCV,
  HistoricalDataParams,
  MarketDataError,
  TimeFrame,
  RateLimitConfig,
  CacheConfig,
  CachedData,
} from '../types/market';

class TwelveDataClient {
  private readonly apiKey: string;
  private readonly baseUrl: string = 'https://api.twelvedata.com';
  private readonly wsUrl: string = 'wss://ws.twelvedata.com/v1/quotes/price';
  private ws: WebSocket | null = null;
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private reconnectTimeout: number = 5000;
  private subscribedSymbols: Set<string> = new Set();
  private messageHandlers: ((data: PriceData) => void)[] = [];
  private creditsUsedToday: number = 0;
  private lastRequestTime: number = 0;

  private cache: Map<string, CachedData<any>> = new Map();

  private readonly config: {
    rateLimit: RateLimitConfig;
    cache: CacheConfig;
  } = {
    rateLimit: {
      maxCreditsPerDay: 800,
      maxRequestsPerSecond: 8,
      maxWebSocketConnections: 1,
    },
    cache: {
      priceDataTTL: 2000, // 2 seconds
      historicalDataTTL: 300000, // 5 minutes
      symbolListTTL: 86400000, // 24 hours
    },
  };

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    if (!this.apiKey) {
      throw new Error('Twelve Data API key is required');
    }
  }

  // WebSocket Connection Management
  public async connectWebSocket(): Promise<void> {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(`${this.wsUrl}?apikey=${this.apiKey}`);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        this.resubscribeSymbols();
        resolve();
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.event === 'price') {
            const priceData: PriceData = {
              symbol: data.symbol,
              bid: parseFloat(data.price),
              ask:
                parseFloat(data.price) + this.calculateSpread(data.symbol, parseFloat(data.price)),
              timestamp: data.timestamp,
              percentChange: parseFloat(data.change_percent || '0'),
            };
            this.updatePriceCache(priceData);
            this.notifySubscribers(priceData);
          }
        } catch (err) {
          console.error('WebSocket message parsing error:', err);
        }
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.handleDisconnect();
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      };
    });
  }

  private handleDisconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectTimeout * Math.pow(2, this.reconnectAttempts - 1);
      console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`);
      setTimeout(() => this.connectWebSocket(), delay);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  private resubscribeSymbols() {
    if (this.subscribedSymbols.size > 0) {
      const symbols = Array.from(this.subscribedSymbols);
      this.sendWebSocketMessage({
        type: 'subscribe',
        symbols,
      });
    }
  }

  private sendWebSocketMessage(message: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }

  // Real-time Price Updates
  public subscribeToSymbol(symbol: string): void {
    if (!this.subscribedSymbols.has(symbol)) {
      this.subscribedSymbols.add(symbol);
      this.sendWebSocketMessage({
        type: 'subscribe',
        symbol,
      });
    }
  }

  public unsubscribeFromSymbol(symbol: string): void {
    if (this.subscribedSymbols.has(symbol)) {
      this.subscribedSymbols.delete(symbol);
      this.sendWebSocketMessage({
        type: 'unsubscribe',
        symbol,
      });
    }
  }

  public onPriceUpdate(handler: (data: PriceData) => void): void {
    this.messageHandlers.push(handler);
  }

  private notifySubscribers(data: PriceData): void {
    this.messageHandlers.forEach((handler) => handler(data));
  }

  // Historical Data
  public async getHistoricalData(params: HistoricalDataParams): Promise<OHLCV[]> {
    const cacheKey = `historical_${params.symbol}_${params.interval}_${params.outputsize}`;
    const cached = this.getFromCache(cacheKey);
    if (cached) return cached;

    await this.checkRateLimit();

    try {
      const response = await axios.get(`${this.baseUrl}/time_series`, {
        params: {
          symbol: params.symbol,
          interval: params.interval,
          outputsize: params.outputsize || 300,
          apikey: this.apiKey,
          format: 'JSON',
        },
      });

      const data = response.data.values.map((item: any) => ({
        timestamp: new Date(item.datetime).getTime(),
        open: parseFloat(item.open),
        high: parseFloat(item.high),
        low: parseFloat(item.low),
        close: parseFloat(item.close),
        volume: parseFloat(item.volume || '0'),
      }));

      this.setInCache(cacheKey, data, this.config.cache.historicalDataTTL);
      this.updateCreditsUsed(response.headers['x-api-credits-used'] || 1);

      return data;
    } catch (error: any) {
      throw this.handleApiError(error);
    }
  }

  // Symbol List and Metadata
  public async getSymbolList(): Promise<MarketSymbol[]> {
    const cacheKey = 'symbol_list';
    const cached = this.getFromCache(cacheKey);
    if (cached) return cached;

    await this.checkRateLimit();

    try {
      const response = await axios.get(`${this.baseUrl}/stocks`, {
        params: {
          apikey: this.apiKey,
          format: 'JSON',
        },
      });

      const symbols = response.data.data.map((item: any) => ({
        symbol: item.symbol,
        displayName: item.name,
        assetClass: this.determineAssetClass(item.symbol),
        description: item.description,
        tickSize: this.getTickSize(item.symbol),
        minQuantity: 0.01,
        maxQuantity: 100,
        tradingHours: '24/5',
        defaultLeverage: this.getDefaultLeverage(item.symbol),
        maxLeverage: this.getMaxLeverage(item.symbol),
        contractSize: this.getContractSize(item.symbol),
      }));

      this.setInCache(cacheKey, symbols, this.config.cache.symbolListTTL);
      this.updateCreditsUsed(response.headers['x-api-credits-used'] || 1);

      return symbols;
    } catch (error: any) {
      throw this.handleApiError(error);
    }
  }

  // Cache Management
  private getFromCache<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
    this.cache.delete(key);
    return null;
  }

  private setInCache<T>(key: string, data: T, ttl: number): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
    });
  }

  private updatePriceCache(data: PriceData): void {
    this.setInCache(`price_${data.symbol}`, data, this.config.cache.priceDataTTL);
  }

  // Rate Limiting
  private async checkRateLimit(): Promise<void> {
    if (this.creditsUsedToday >= this.config.rateLimit.maxCreditsPerDay) {
      throw new Error('Daily API credit limit reached');
    }

    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    const minInterval = 1000 / this.config.rateLimit.maxRequestsPerSecond;

    if (timeSinceLastRequest < minInterval) {
      await new Promise((resolve) => setTimeout(resolve, minInterval - timeSinceLastRequest));
    }

    this.lastRequestTime = now;
  }

  private updateCreditsUsed(credits: number): void {
    this.creditsUsedToday += credits;
    // Reset credits at midnight UTC
    const now = new Date();
    const midnight = new Date(now);
    midnight.setUTCHours(24, 0, 0, 0);
    const timeUntilReset = midnight.getTime() - now.getTime();
    setTimeout(() => {
      this.creditsUsedToday = 0;
    }, timeUntilReset);
  }

  // Helper Methods
  private calculateSpread(symbol: string, price: number): number {
    // Implement spread calculation based on asset class
    const assetClass = this.determineAssetClass(symbol);
    switch (assetClass) {
      case 'forex':
        return price * 0.0002; // 0.2 pips for major pairs
      case 'stocks':
        return price * 0.0005; // 0.05% spread
      case 'crypto':
        return price * 0.0015; // 0.15% spread
      case 'indices':
        return price * 0.0005; // 0.05% spread
      case 'commodities':
        return price * 0.0002; // 0.02% spread
      default:
        return price * 0.0005;
    }
  }

  private determineAssetClass(symbol: string): AssetClass {
    // Implement logic to determine asset class from symbol
    if (symbol.length === 6 && /^[A-Z]{6}$/.test(symbol)) return 'forex';
    if (symbol.endsWith('USD') || symbol.endsWith('USDT')) return 'crypto';
    if (symbol.includes('.')) return 'stocks';
    if (symbol.startsWith('^')) return 'indices';
    return 'commodities';
  }

  private getTickSize(symbol: string): number {
    const assetClass = this.determineAssetClass(symbol);
    switch (assetClass) {
      case 'forex':
        return 0.00001;
      case 'stocks':
        return 0.01;
      case 'crypto':
        return 0.1;
      case 'indices':
        return 0.1;
      case 'commodities':
        return 0.01;
      default:
        return 0.01;
    }
  }

  private getDefaultLeverage(symbol: string): number {
    const assetClass = this.determineAssetClass(symbol);
    switch (assetClass) {
      case 'forex':
        return 100;
      case 'stocks':
        return 5;
      case 'crypto':
        return 3;
      case 'indices':
        return 20;
      case 'commodities':
        return 10;
      default:
        return 5;
    }
  }

  private getMaxLeverage(symbol: string): number {
    const assetClass = this.determineAssetClass(symbol);
    switch (assetClass) {
      case 'forex':
        return 500;
      case 'stocks':
        return 20;
      case 'crypto':
        return 10;
      case 'indices':
        return 100;
      case 'commodities':
        return 200;
      default:
        return 20;
    }
  }

  private getContractSize(symbol: string): number {
    const assetClass = this.determineAssetClass(symbol);
    switch (assetClass) {
      case 'forex':
        return 100000; // Standard lot
      case 'stocks':
        return 1; // 1 share
      case 'crypto':
        return 1; // 1 unit
      case 'indices':
        return 1; // 1 contract
      case 'commodities':
        return symbol.includes('GOLD') ? 100 : 1000; // 100 oz for gold, 1000 for others
      default:
        return 1;
    }
  }

  private handleApiError(error: any): MarketDataError {
    if (error.response) {
      return {
        code: error.response.data.code || 'API_ERROR',
        message: error.response.data.message || 'API request failed',
        status: error.response.status,
      };
    }
    return {
      code: 'NETWORK_ERROR',
      message: error.message || 'Network request failed',
      status: 0,
    };
  }
}

// Create singleton instance
const twelveDataClient = new TwelveDataClient(import.meta.env.VITE_TWELVE_DATA_API_KEY);
export default twelveDataClient;
