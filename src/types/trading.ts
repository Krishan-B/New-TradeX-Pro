export type AssetClass = 'forex' | 'stocks' | 'indices' | 'commodities' | 'crypto';
export type OrderType = 'market' | 'limit' | 'stop' | 'stop_limit';
export type OrderSide = 'buy' | 'sell';
export type OrderStatus = 'pending' | 'executed' | 'cancelled' | 'rejected';

export interface Symbol {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  contractSize: number;
  minVolume: number;
  maxVolume: number;
  leverageOptions: number[];
  defaultLeverage: number;
  pipSize: number;
  tickSize: number;
  tradingHours: string;
  spreadPercent?: number;
}

export interface Position {
  id: string;
  user_id: string;
  symbol: string;
  asset_class: AssetClass;
  side: OrderSide;
  volume: number;
  entry_price: number;
  current_price: number;
  stop_loss: number | null;
  take_profit: number | null;
  leverage: number;
  margin_required: number;
  profit_loss: number;
  swap_fee: number;
  commission: number;
  opened_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  symbol: string;
  asset_class: AssetClass;
  order_type: OrderType;
  side: OrderSide;
  volume: number;
  requested_price: number | null;
  executed_price: number | null;
  stop_loss: number | null;
  take_profit: number | null;
  leverage: number;
  status: OrderStatus;
  rejection_reason?: string;
  position_id?: string;
  created_at: string;
  executed_at?: string;
}

export interface OrderFormData {
  symbol: string;
  orderType: OrderType;
  side: OrderSide;
  volume: number;
  leverage: number;
  price?: number;
  stopLoss?: number;
  takeProfit?: number;
}

export interface MarginCalculation {
  marginRequired: number;
  potentialRisk: number;
  riskRewardRatio: number | null;
}
