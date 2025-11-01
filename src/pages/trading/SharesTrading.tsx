import TradingLayout from '../../components/layout/TradingLayout';

export default function SharesTrading() {
  return (
    <TradingLayout
      title="Shares Trading"
      description="Trade US stocks and global tech giants with leverage up to 1:20"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Trade Shares with Us?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Global Market Access</h3>
              <p className="text-text-secondary">
                Trade shares of leading US companies and tech giants. Get exposure to the world's
                biggest companies through CFDs.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Competitive Leverage</h3>
              <p className="text-text-secondary">
                Trade shares with leverage up to 1:20, allowing you to maximize your potential
                returns while managing your capital efficiently.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Advanced Analysis</h3>
              <p className="text-text-secondary">
                Access professional charting tools, real-time market data, and comprehensive company
                information to make informed trading decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Shares</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Tech Giants</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Apple (AAPL)</li>
                <li>Microsoft (MSFT)</li>
                <li>Google (GOOGL)</li>
                <li>Amazon (AMZN)</li>
                <li>Meta (META)</li>
              </ul>
            </div>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Popular Stocks</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Tesla (TSLA)</li>
                <li>NVIDIA (NVDA)</li>
                <li>Netflix (NFLX)</li>
                <li>Disney (DIS)</li>
                <li>Boeing (BA)</li>
              </ul>
            </div>
          </div>

          {/* Trading Conditions */}
          <div className="mt-8 p-6 bg-bg-secondary rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-4">Trading Conditions</h3>
            <div className="space-y-3 text-text-secondary">
              <div className="flex justify-between">
                <span>Maximum Leverage:</span>
                <span className="font-medium">1:20</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Trade Size:</span>
                <span className="font-medium">0.1 share</span>
              </div>
              <div className="flex justify-between">
                <span>Commission:</span>
                <span className="font-medium">0.1% per side</span>
              </div>
              <div className="flex justify-between">
                <span>Trading Hours:</span>
                <span className="font-medium">US Market Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="mt-12 p-6 bg-warning/10 border border-warning rounded-lg">
        <p className="text-sm text-text-secondary text-center">
          <span className="font-bold text-warning">⚠️ Risk Warning:</span> Trading shares involves
          substantial risk and is not suitable for all investors. The high degree of leverage can
          work against you as well as for you. Before deciding to trade shares you should carefully
          consider your investment objectives, level of experience, and risk appetite.
        </p>
      </div>
    </TradingLayout>
  );
}
