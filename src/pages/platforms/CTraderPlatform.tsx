import PlatformLayout from '../../components/layout/PlatformLayout';

export default function CTraderPlatform() {
  return (
    <PlatformLayout
      title="cTrader Platform"
      description="A powerful trading platform for forex and CFDs with advanced charting and automation"
      downloadLinks={{
        windows: 'https://spotware.com/downloads/ctrader/ctrader-setup.exe',
        web: 'https://ctrader.com/web',
        mobile: 'https://ctrader.com/mobile',
      }}
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Why Choose cTrader?</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Intuitive Interface</h3>
              <p className="text-text-secondary">
                cTrader offers a clean, modern interface with customizable layouts and advanced
                charting tools for professional traders.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Automated Trading</h3>
              <p className="text-text-secondary">
                Develop and run trading robots using cTrader Automate (cAlgo). Backtest and optimize
                strategies with built-in tools.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Level II Pricing</h3>
              <p className="text-text-secondary">
                Access full market depth and order book for transparent pricing and fast execution.
              </p>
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
                <li>Market, limit, stop, and OCO orders</li>
                <li>Multiple order execution modes</li>
                <li>Advanced risk management tools</li>
                <li>Real-time quotes and news</li>
                <li>One-click trading from chart</li>
              </ul>
            </div>

            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Charting & Analysis</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Dozens of built-in indicators</li>
                <li>Multiple chart types and timeframes</li>
                <li>Custom indicator support</li>
                <li>Financial news and calendar</li>
              </ul>
            </div>

            <div className="p-6 bg-bg-secondary rounded-lg border border-border-color">
              <h4 className="font-bold mb-3">Platform Customization</h4>
              <ul className="space-y-2 text-text-secondary">
                <li>Customizable interface</li>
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
        <h2 className="text-3xl font-bold mb-6 text-center">cTrader Mobile Trading</h2>
        <p className="text-text-secondary text-center text-lg mb-8 max-w-3xl mx-auto">
          Trade from anywhere with the cTrader mobile app. Available for iOS and Android devices
          with full platform functionality.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-bg-secondary rounded-lg border border-border-color text-center">
            <img
              src="/path/to/app-store-badge.png"
              alt="Download on the App Store"
              className="h-12 mx-auto mb-4"
            />
            <p className="text-text-secondary">
              Download cTrader for iOS devices from the App Store
            </p>
          </div>
          <div className="p-6 bg-bg-secondary rounded-lg border border-border-color text-center">
            <img
              src="/path/to/google-play-badge.png"
              alt="Get it on Google Play"
              className="h-12 mx-auto mb-4"
            />
            <p className="text-text-secondary">
              Download cTrader for Android devices from Google Play
            </p>
          </div>
        </div>
      </section>
    </PlatformLayout>
  );
}
