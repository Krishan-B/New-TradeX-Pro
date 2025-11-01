import TradingLayout from '../../components/layout/TradingLayout';

export default function CommoditiesTrading() {
  return (
    <TradingLayout
      title="Commodities Trading"
      description="Trade precious metals and energy products with competitive pricing and leverage up to 1:200"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Trade Commodities with Us?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Diverse Markets</h3>
              <p className="text-text-secondary">
                Access a wide range of commodity markets including gold, silver, and crude oil.
                Trade both precious metals and energy products on one platform.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Competitive Leverage</h3>
              <p className="text-text-secondary">
                Trade commodities with leverage up to 1:200, allowing you to maximize your potential
                returns while managing your risk effectively.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Professional Tools</h3>
              <p className="text-text-secondary">
                Access advanced charting, technical analysis tools, and real-time market data to
                make informed trading decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Commodities</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Precious Metals</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Gold (XAUUSD)</li>
                <li>Silver (XAGUSD)</li>
                <li>Platinum (XPTUSD)</li>
                <li>Palladium (XPDUSD)</li>
              </ul>
            </div>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Energy</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Crude Oil (USOIL)</li>
                <li>Brent Oil (UKOIL)</li>
                <li>Natural Gas (NGAS)</li>
              </ul>
            </div>
          </div>

          {/* Trading Conditions */}
          <div className="mt-8 p-6 bg-bg-secondary rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-4">Trading Conditions</h3>
            <div className="space-y-3 text-text-secondary">
              <div className="flex justify-between">
                <span>Maximum Leverage:</span>
                <span className="font-medium">1:200</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Trade Size:</span>
                <span className="font-medium">0.01 lot</span>
              </div>
              <div className="flex justify-between">
                <span>Spreads:</span>
                <span className="font-medium">From 0.3 points</span>
              </div>
              <div className="flex justify-between">
                <span>Trading Hours:</span>
                <span className="font-medium">23/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="mt-12 p-6 bg-warning/10 border border-warning rounded-lg">
        <p className="text-sm text-text-secondary text-center">
          <span className="font-bold text-warning">⚠️ Risk Warning:</span> Commodity trading carries
          a high level of risk and may not be suitable for all investors. The high degree of
          leverage can work against you as well as for you. You should carefully consider your
          investment objectives, experience level, and risk appetite before trading commodities.
        </p>
      </div>
    </TradingLayout>
  );
}
