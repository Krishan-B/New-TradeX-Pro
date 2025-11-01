import TradingLayout from '../../components/layout/TradingLayout';

export default function IndicesTrading() {
  return (
    <TradingLayout
      title="Indices Trading"
      description="Trade major global market indices with competitive spreads and leverage up to 1:100"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Trade Indices with Us?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Global Market Access</h3>
              <p className="text-text-secondary">
                Trade major indices from the US, Europe, and Asia. Get exposure to the world's
                leading stock markets through a single instrument.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Flexible Leverage</h3>
              <p className="text-text-secondary">
                Access leverage up to 1:100 on major indices, allowing you to maximize your trading
                potential while managing risk effectively.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Comprehensive Analysis Tools</h3>
              <p className="text-text-secondary">
                Access advanced technical analysis tools, real-time market data, and economic
                calendars to make informed trading decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Indices</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">US Indices</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>S&P 500 (US500)</li>
                <li>Nasdaq 100 (NAS100)</li>
                <li>Dow Jones (US30)</li>
              </ul>
            </div>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">European Indices</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>DAX 40 (GER40)</li>
                <li>FTSE 100 (UK100)</li>
                <li>CAC 40 (FRA40)</li>
              </ul>
            </div>
          </div>

          {/* Trading Conditions */}
          <div className="mt-8 p-6 bg-bg-secondary rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-4">Trading Conditions</h3>
            <div className="space-y-3 text-text-secondary">
              <div className="flex justify-between">
                <span>Maximum Leverage:</span>
                <span className="font-medium">1:100</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Trade Size:</span>
                <span className="font-medium">0.1 lot</span>
              </div>
              <div className="flex justify-between">
                <span>Spreads:</span>
                <span className="font-medium">From 0.8 points</span>
              </div>
              <div className="flex justify-between">
                <span>Trading Hours:</span>
                <span className="font-medium">Varies by index</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="mt-12 p-6 bg-warning/10 border border-warning rounded-lg">
        <p className="text-sm text-text-secondary text-center">
          <span className="font-bold text-warning">⚠️ Risk Warning:</span> Trading indices involves
          substantial risk and is not suitable for all investors. The high degree of leverage can
          work against you as well as for you. Before deciding to trade indices you should carefully
          consider your investment objectives, level of experience, and risk appetite.
        </p>
      </div>
    </TradingLayout>
  );
}
