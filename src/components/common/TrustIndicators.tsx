interface TrustIndicatorsProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const TrustIndicators = ({ className = '', variant = 'dark' }: TrustIndicatorsProps) => {
  const badgeColor = variant === 'dark' ? 'border-border-color' : 'border-gray-200';
  const textColor = variant === 'dark' ? 'text-text-primary' : 'text-gray-600';

  return (
    <div className={`space-y-12 ${className}`}>
      {/* Regulatory Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div
          className={`flex flex-col items-center justify-center p-6 border ${badgeColor} rounded-lg hover:border-brand transition-colors duration-200`}
        >
          <img src="/images/badges/asic-logo.svg" alt="ASIC Regulated" className="h-12 mb-4" />
          <span className={`text-sm ${textColor} text-center`}>
            Australian Securities and Investments Commission
          </span>
        </div>
        <div
          className={`flex flex-col items-center justify-center p-6 border ${badgeColor} rounded-lg hover:border-brand transition-colors duration-200`}
        >
          <img src="/images/badges/cysec-logo.svg" alt="CySEC Regulated" className="h-12 mb-4" />
          <span className={`text-sm ${textColor} text-center`}>
            Cyprus Securities and Exchange Commission
          </span>
        </div>
        <div
          className={`flex flex-col items-center justify-center p-6 border ${badgeColor} rounded-lg hover:border-brand transition-colors duration-200`}
        >
          <img src="/images/badges/fca-logo.svg" alt="FCA Regulated" className="h-12 mb-4" />
          <span className={`text-sm ${textColor} text-center`}>Financial Conduct Authority UK</span>
        </div>
        <div
          className={`flex flex-col items-center justify-center p-6 border ${badgeColor} rounded-lg hover:border-brand transition-colors duration-200`}
        >
          <img src="/images/badges/fsca-logo.svg" alt="FSCA Regulated" className="h-12 mb-4" />
          <span className={`text-sm ${textColor} text-center`}>
            Financial Sector Conduct Authority
          </span>
        </div>
      </div>

      {/* Security & Compliance Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className={`flex items-center gap-3 p-4 border ${badgeColor} rounded-lg`}>
          <div className="w-12 h-12 flex items-center justify-center bg-brand/10 rounded-full">
            <span className="material-icons text-brand text-2xl">security</span>
          </div>
          <div>
            <div className={`font-semibold ${textColor}`}>SSL Secure</div>
            <div className="text-sm text-text-secondary">256-bit encryption</div>
          </div>
        </div>
        <div className={`flex items-center gap-3 p-4 border ${badgeColor} rounded-lg`}>
          <div className="w-12 h-12 flex items-center justify-center bg-brand/10 rounded-full">
            <span className="material-icons text-brand text-2xl">shield</span>
          </div>
          <div>
            <div className={`font-semibold ${textColor}`}>Segregated Funds</div>
            <div className="text-sm text-text-secondary">Tier-1 Banks</div>
          </div>
        </div>
        <div className={`flex items-center gap-3 p-4 border ${badgeColor} rounded-lg`}>
          <div className="w-12 h-12 flex items-center justify-center bg-brand/10 rounded-full">
            <span className="material-icons text-brand text-2xl">gavel</span>
          </div>
          <div>
            <div className={`font-semibold ${textColor}`}>Regulated</div>
            <div className="text-sm text-text-secondary">Multi-jurisdiction</div>
          </div>
        </div>
        <div className={`flex items-center gap-3 p-4 border ${badgeColor} rounded-lg`}>
          <div className="w-12 h-12 flex items-center justify-center bg-brand/10 rounded-full">
            <span className="material-icons text-brand text-2xl">verified_user</span>
          </div>
          <div>
            <div className={`font-semibold ${textColor}`}>GDPR</div>
            <div className="text-sm text-text-secondary">Compliant</div>
          </div>
        </div>
      </div>
    </div>
  );
};
