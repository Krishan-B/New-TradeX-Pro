import AssetTree from '../components/trading/AssetTree';
import MarketWatch from '../components/trading/MarketWatch';
import TradingChart from '../components/charts/TradingChart';
import TradingPanel from '../components/trading/TradingPanel';
import PortfolioFooter from '../components/trading/PortfolioFooter';
import { PANEL_DIMENSIONS } from '../config/constants';

export default function Dashboard() {
  return (
    <div className="h-screen flex flex-col bg-bg-primary text-text-primary">
      {/* Header */}
      <div className="h-[60px] bg-bg-tertiary border-b-2 border-border-color px-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-brand">TradeX Pro</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">User: trader@example.com</span>
          <button className="text-sm px-4 py-2 bg-bg-secondary hover:bg-bg-tertiary rounded border border-border-color">
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Asset Tree */}
        <div style={{ width: PANEL_DIMENSIONS.assetTreeWidth }} className="flex-shrink-0">
          <AssetTree />
        </div>

        {/* Center Area - Market Watch + Chart */}
        <div className="flex-1 flex flex-col">
          {/* Market Watch */}
          <div style={{ height: PANEL_DIMENSIONS.marketWatchHeight }} className="flex-shrink-0">
            <MarketWatch />
          </div>

          {/* Chart */}
          <div className="flex-1">
            <TradingChart />
          </div>
        </div>

        {/* Right Sidebar - Trading Panel */}
        <div style={{ width: PANEL_DIMENSIONS.tradingPanelWidth }} className="flex-shrink-0">
          <TradingPanel />
        </div>
      </div>

      {/* Portfolio Footer */}
      <div style={{ height: PANEL_DIMENSIONS.portfolioFooterHeight }} className="flex-shrink-0">
        <PortfolioFooter />
      </div>
    </div>
  );
}
