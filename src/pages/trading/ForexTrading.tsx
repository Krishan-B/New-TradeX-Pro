import TradingLayout from '../../components/layout/TradingLayout';

export default function ForexTrading() {
  return (
    <TradingLayout
      title="Forex Trading"
      description="Trade major, minor and exotic currency pairs with competitive spreads and leverage up to 1:500"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Trade Forex with Us?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Competitive Spreads</h3>
              <p className="text-text-secondary">
                Trade major currency pairs with spreads from 0.0 pips. Our raw spread accounts offer
                institutional-grade pricing with no markup.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">High Leverage</h3>
              <p className="text-text-secondary">
                Access up to 1:500 leverage on major forex pairs, allowing you to control larger
                positions with a smaller capital investment.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Advanced Platform</h3>
              <p className="text-text-secondary">
                Trade on our professional platform with advanced charting, multiple order types, and
                risk management tools.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Currency Pairs</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Major Pairs</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>EUR/USD</li>
                <li>GBP/USD</li>
                <li>USD/JPY</li>
                <li>USD/CHF</li>
                <li>USD/CAD</li>
              </ul>
            </div>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Minor Pairs</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>EUR/GBP</li>
                <li>GBP/JPY</li>
                <li>EUR/AUD</li>
                <li>EUR/CAD</li>
                <li>AUD/USD</li>
              </ul>
            </div>
          </div>

          {/* Trading Conditions */}
          <div className="mt-8 p-6 bg-bg-secondary rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-4">Trading Conditions</h3>
            <div className="space-y-3 text-text-secondary">
              <div className="flex justify-between">
                <span>Minimum Spread:</span>
                <span className="font-medium">From 0.0 pips</span>
              </div>
              <div className="flex justify-between">
                <span>Maximum Leverage:</span>
                <span className="font-medium">1:500</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Trade Size:</span>
                <span className="font-medium">0.01 lot</span>
              </div>
              <div className="flex justify-between">
                <span>Trading Hours:</span>
                <span className="font-medium">24/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="mt-12 p-6 bg-warning/10 border border-warning rounded-lg">
        <p className="text-sm text-text-secondary text-center">
          <span className="font-bold text-warning">⚠️ Risk Warning:</span> Trading foreign exchange
          carries a high level of risk and may not be suitable for all investors. Leverage can work
          against you as well as for you. Before deciding to trade foreign exchange you should
          carefully consider your investment objectives, experience level, and risk appetite.
        </p>
      </div>
    </TradingLayout>
  );
}
