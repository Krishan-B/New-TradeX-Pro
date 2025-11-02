import { Link } from 'react-router-dom';
import Button from './Button';

interface TradingFeature {
  icon: string;
  title: string;
  description: string;
  stats: Array<{ value: string; label: string }>;
  cta: { label: string; link: string };
  image: string;
}

const tradingFeatures: TradingFeature[] = [
  {
    icon: 'currency_exchange',
    title: 'Forex Trading',
    description:
      'Trade major, minor and exotic currency pairs with ultra-low spreads and fast execution.',
    stats: [
      { value: '0.0', label: 'Spreads from (pips)' },
      { value: '60+', label: 'Currency Pairs' },
      { value: '500:1', label: 'Max Leverage' },
    ],
    cta: { label: 'Trade Forex', link: '/trading/forex' },
    image: '/images/trading/forex-trading.webp',
  },
  {
    icon: 'currency_bitcoin',
    title: 'Cryptocurrency CFDs',
    description:
      'Trade the most popular cryptocurrencies with competitive fees and deep liquidity.',
    stats: [
      { value: '20+', label: 'Crypto Pairs' },
      { value: '20:1', label: 'Max Leverage' },
      { value: '24/7', label: 'Trading' },
    ],
    cta: { label: 'Trade Crypto', link: '/trading/crypto' },
    image: '/images/trading/crypto-trading.webp',
  },
  {
    icon: 'candlestick_chart',
    title: 'Share CFDs',
    description: 'Access global stock markets with competitive commissions and low spreads.',
    stats: [
      { value: '1000+', label: 'Global Shares' },
      { value: '20:1', label: 'Max Leverage' },
      { value: '0%', label: 'Commission' },
    ],
    cta: { label: 'Trade Shares', link: '/trading/shares' },
    image: '/images/trading/shares-trading.webp',
  },
];

interface TradingFeaturesProps {
  className?: string;
}

export const TradingFeatures = ({ className = '' }: TradingFeaturesProps) => {
  return (
    <div className={`space-y-24 ${className}`}>
      {tradingFeatures.map((feature, index) => (
        <div
          key={feature.title}
          className={`flex items-center gap-16 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
        >
          {/* Content */}
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-3 text-brand">
              <span className="material-icons text-3xl">{feature.icon}</span>
              <h3 className="text-3xl font-semibold">{feature.title}</h3>
            </div>

            <p className="text-lg text-text-secondary">{feature.description}</p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6">
              {feature.stats.map((stat) => (
                <div key={stat.label} className="p-4 border border-border-color rounded-lg">
                  <div className="text-2xl font-semibold text-brand mb-1">{stat.value}</div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <Link to={feature.cta.link}>
                <Button variant="outline" size="lg" className="hover:bg-brand hover:text-white">
                  {feature.cta.label}
                  <span className="material-icons ml-2">arrow_forward</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1">
            <div className="relative aspect-4/3 rounded-lg overflow-hidden">
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 to-transparent" />
            </div>
          </div>
        </div>
      ))}

      {/* Platform Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-icons text-brand text-3xl">speed</span>
          </div>
          <h4 className="text-xl font-semibold mb-2">Ultra-Fast Execution</h4>
          <p className="text-text-secondary">
            Execute trades in under 0.0045 seconds with our advanced infrastructure
          </p>
        </div>

        <div className="text-center p-8">
          <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-icons text-brand text-3xl">trending_up</span>
          </div>
          <h4 className="text-xl font-semibold mb-2">Advanced Charts</h4>
          <p className="text-text-secondary">
            Professional TradingView charts with 50+ technical indicators
          </p>
        </div>

        <div className="text-center p-8">
          <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-icons text-brand text-3xl">devices</span>
          </div>
          <h4 className="text-xl font-semibold mb-2">Multi-Platform</h4>
          <p className="text-text-secondary">
            Trade seamlessly across web, desktop and mobile devices
          </p>
        </div>
      </div>
    </div>
  );
};

export default TradingFeatures;
