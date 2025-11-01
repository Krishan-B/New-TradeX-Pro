import { useEffect } from 'react';

interface TrustIndicatorsProps {
  className?: string;
}

export const TrustIndicators = ({ className = '' }: TrustIndicatorsProps) => {
  useEffect(() => {
    // Load Trustpilot widget script
    const script = document.createElement('script');
    script.src = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      {/* Trustpilot Widget */}
      <div
        className="trustpilot-widget"
        data-locale="en-US"
        data-template-id="5419b732-a4e8-4af5-9225-74dcc64f3b4c"
        data-businessunit-id="YOUR_BUSINESS_UNIT_ID"
        data-style-height="24px"
        data-style-width="100%"
        data-theme="light"
      >
        <a href="https://www.trustpilot.com/review/tradexpro.com" target="_blank" rel="noopener">
          Trustpilot
        </a>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center gap-6">
        <div className="flex items-center gap-2 bg-white/10 rounded px-3 py-2">
          <img src="/images/badges/ssl-secure.svg" alt="SSL Secure" className="h-8" />
          <span className="text-sm">256-bit SSL Security</span>
        </div>
        <div className="flex items-center gap-2 bg-white/10 rounded px-3 py-2">
          <img src="/images/badges/gdpr-compliant.svg" alt="GDPR" className="h-8" />
          <span className="text-sm">GDPR Compliant</span>
        </div>
        <div className="flex items-center gap-2 bg-white/10 rounded px-3 py-2">
          <img src="/images/badges/cloud-protected.svg" alt="Cloud Protected" className="h-8" />
          <span className="text-sm">Cloud Protected</span>
        </div>
      </div>
    </div>
  );
};
