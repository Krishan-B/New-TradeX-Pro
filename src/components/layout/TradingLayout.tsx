import { ReactNode } from 'react';

interface TradingLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function TradingLayout({ title, description, children }: TradingLayoutProps) {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Hero Section */}
      <section className="bg-bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">{title}</h1>
          <p className="text-text-secondary text-center text-xl max-w-3xl mx-auto mb-8">
            {description}
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">{children}</div>

      {/* CTA Section */}
      <section className="bg-bg-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Start Trading Today</h3>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Join traders worldwide learning to trade with zero risk on our professional trading
            platform
          </p>
          <a
            href="/register"
            className="inline-block bg-brand hover:bg-brand/80 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
          >
            Open Free Account
          </a>
        </div>
      </section>
    </div>
  );
}
