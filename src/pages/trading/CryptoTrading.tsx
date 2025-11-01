import TradingLayout from '../../components/layout/TradingLayout';

export default function CryptoTrading() {
  return (
    <TradingLayout
      title="Cryptocurrency Trading"
      description="Trade major cryptocurrencies with leverage up to 1:10 and competitive spreads"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Trade Crypto with Us?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Major Cryptocurrencies</h3>
              <p className="text-text-secondary">
                Trade the most popular cryptocurrencies including Bitcoin, Ethereum, and more.
                Access the crypto markets with a regulated broker.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Professional Platform</h3>
              <p className="text-text-secondary">
                Trade cryptocurrencies on our advanced platform with professional charting tools,
                multiple order types, and risk management features.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Secure Trading</h3>
              <p className="text-text-secondary">
                Trade crypto CFDs without the need to own or store actual cryptocurrencies. Benefit
                from the security of trading with a regulated broker.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Cryptocurrencies</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Major Cryptos</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Bitcoin (BTCUSD)</li>
                <li>Ethereum (ETHUSD)</li>
                <li>Ripple (XRPUSD)</li>
              </ul>
            </div>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Alt Coins</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Litecoin (LTCUSD)</li>
                <li>Bitcoin Cash (BCHUSD)</li>
                <li>Cardano (ADAUSD)</li>
              </ul>
            </div>
          </div>

          {/* Trading Conditions */}
          <div className="mt-8 p-6 bg-bg-secondary rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-4">Trading Conditions</h3>
            <div className="space-y-3 text-text-secondary">
              <div className="flex justify-between">
                <span>Maximum Leverage:</span>
                <span className="font-medium">1:10</span>
              </div>
              <div className="flex justify-between">
                <span>Minimum Trade Size:</span>
                <span className="font-medium">0.01 lot</span>
              </div>
              <div className="flex justify-between">
                <span>Spreads:</span>
                <span className="font-medium">From 0.5%</span>
              </div>
              <div className="flex justify-between">
                <span>Trading Hours:</span>
                <span className="font-medium">24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="mt-12 p-6 bg-warning/10 border border-warning rounded-lg">
        <p className="text-sm text-text-secondary text-center">
          <span className="font-bold text-warning">⚠️ Risk Warning:</span> Cryptocurrency trading
          involves substantial risk and is not suitable for all investors. The high volatility and
          technical complexity can work against you. You should carefully consider whether you
          understand how cryptocurrency trading works and whether you can afford to take the high
          risk of losing your money.
        </p>
      </div>
    </TradingLayout>
  );
}
