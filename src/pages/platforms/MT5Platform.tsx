import PlatformLayout from '../../components/layout/PlatformLayout';

export default function MT5Platform() {
  return (
    <PlatformLayout
      title="MetaTrader 5 (MT5)"
      description="The next-generation multi-asset trading platform for forex, stocks, and futures"
      downloadLinks={{
        windows: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/MetaTrader5.exe',
        mac: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/MetaTrader5.dmg',
        mobile: 'https://www.metatrader5.com/en/mobile-trading',
      }}
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Choose MetaTrader 5?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Multi-Asset Trading</h3>
              <p className="text-text-secondary">
                Trade forex, stocks, futures, and cryptocurrencies on a single platform. MT5 offers
                advanced order management and market depth features.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Advanced Charting & Analysis</h3>
              <p className="text-text-secondary">
                Access 38 built-in indicators, 44 analytical objects, and 21 timeframes. Use
                economic calendar and financial news for informed trading decisions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Algorithmic Trading</h3>
              <p className="text-text-secondary">
                Develop and run trading robots and custom indicators using MQL5. Backtest and
                optimize strategies with the built-in strategy tester.
              </p>
            </div>
          </div>

          {/* System Requirements */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-4">System Requirements</h3>
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Windows</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Operating System: Windows 7 or higher</li>
                <li>Processor: 1.5 GHz Intel/AMD</li>
                <li>Memory: 2 GB RAM</li>
                <li>Internet: Stable connection</li>
              </ul>
              <h4 className="font-bold mt-6 mb-3">Mac</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Operating System: macOS 10.12 or higher</li>
                <li>Memory: 2 GB RAM</li>
                <li>Hard Drive: 150 MB free space</li>
                <li>Internet: Stable connection</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          <div className="grid gap-6">
            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Trading Features</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Market, pending, and stop orders</li>
                <li>6 pending order types</li>
                <li>Market depth and order book</li>
                <li>Real-time quotes and news</li>
                <li>One-click trading from chart</li>
              </ul>
            </div>

            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Analytical Tools</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>38 built-in technical indicators</li>
                <li>44 analytical objects</li>
                <li>21 timeframes</li>
                <li>Custom indicator support</li>
                <li>Financial news and calendar</li>
              </ul>
            </div>

            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Platform Customization</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Customizable interface</li>
                <li>Multiple chart types</li>
                <li>Template and profile support</li>
                <li>Multi-language support</li>
                <li>Alerts and notifications</li>
                <li>Mobile trading support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Trading Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold mb-6 text-center">MT5 Mobile Trading</h2>
        <p className="text-text-secondary text-center text-lg mb-8 max-w-3xl mx-auto">
          Trade from anywhere with the MetaTrader 5 mobile app. Available for iOS and Android
          devices with full platform functionality.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-bg-secondary rounded-lg border border-border-color text-center">
            <img
              src="/path/to/app-store-badge.png"
              alt="Download on the App Store"
              className="h-12 mx-auto mb-4"
            />
            <p className="text-text-secondary">Download MT5 for iOS devices from the App Store</p>
          </div>
          <div className="p-6 bg-bg-secondary rounded-lg border border-border-color text-center">
            <img
              src="/path/to/google-play-badge.png"
              alt="Get it on Google Play"
              className="h-12 mx-auto mb-4"
            />
            <p className="text-text-secondary">Download MT5 for Android devices from Google Play</p>
          </div>
        </div>
      </section>
    </PlatformLayout>
  );
}
