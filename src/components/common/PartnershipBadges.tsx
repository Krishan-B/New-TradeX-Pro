interface PartnershipBadgesProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const PartnershipBadges = ({ className = '', variant = 'dark' }: PartnershipBadgesProps) => {
  const badgeColor = variant === 'dark' ? 'border-border-color' : 'border-gray-200';
  const bgColor = variant === 'dark' ? 'bg-bg-secondary' : 'bg-white';
  const textColor = variant === 'dark' ? 'text-text-primary' : 'text-gray-600';

  return (
    <div className={`space-y-12 ${className}`}>
      {/* Major Partners */}
      <div className="text-center space-y-6">
        <h3 className={`text-2xl font-semibold ${textColor}`}>Strategic Partners</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Bloomberg Partnership */}
          <div
            className={`flex flex-col items-center p-8 border ${badgeColor} rounded-lg ${bgColor}`}
          >
            <img src="/images/partners/bloomberg-logo.svg" alt="Bloomberg" className="h-12 mb-4" />
            <span className="text-brand font-semibold mb-2">Media Partner</span>
            <p className="text-sm text-text-secondary text-center">
              Official media and content partnership
            </p>
          </div>

          {/* TradingView Integration */}
          <div
            className={`flex flex-col items-center p-8 border ${badgeColor} rounded-lg ${bgColor}`}
          >
            <img
              src="/images/partners/tradingview-logo.svg"
              alt="TradingView"
              className="h-12 mb-4"
            />
            <span className="text-brand font-semibold mb-2">Charts Provider</span>
            <p className="text-sm text-text-secondary text-center">
              Advanced charting and analysis tools
            </p>
          </div>

          {/* MetaQuotes Partnership */}
          <div
            className={`flex flex-col items-center p-8 border ${badgeColor} rounded-lg ${bgColor}`}
          >
            <img
              src="/images/partners/metaquotes-logo.svg"
              alt="MetaQuotes"
              className="h-12 mb-4"
            />
            <span className="text-brand font-semibold mb-2">Technology Partner</span>
            <p className="text-sm text-text-secondary text-center">
              MT4/MT5 trading platform provider
            </p>
          </div>
        </div>
      </div>

      {/* Technology Partners */}
      <div className="text-center space-y-6">
        <h3 className={`text-2xl font-semibold ${textColor}`}>Technology Partners</h3>
        <div className="flex flex-wrap justify-center items-center gap-8">
          <img
            src="/images/partners/aws-logo.svg"
            alt="Amazon Web Services"
            className="h-8 opacity-60 hover:opacity-100 transition-opacity duration-200"
          />
          <img
            src="/images/partners/equinix-logo.svg"
            alt="Equinix"
            className="h-8 opacity-60 hover:opacity-100 transition-opacity duration-200"
          />
          <img
            src="/images/partners/onespan-logo.svg"
            alt="OneSpan"
            className="h-8 opacity-60 hover:opacity-100 transition-opacity duration-200"
          />
          <img
            src="/images/partners/cloudflare-logo.svg"
            alt="Cloudflare"
            className="h-8 opacity-60 hover:opacity-100 transition-opacity duration-200"
          />
        </div>
      </div>
    </div>
  );
};

export default PartnershipBadges;
