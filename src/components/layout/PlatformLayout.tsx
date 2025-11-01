import { ReactNode } from 'react';
import { Button } from '@mantine/core';

interface PlatformLayoutProps {
  title: string;
  description: string;
  downloadLinks: {
    windows?: string;
    mac?: string;
    web?: string;
    mobile?: string;
  };
  children: ReactNode;
}

export default function PlatformLayout({
  title,
  description,
  downloadLinks,
  children,
}: PlatformLayoutProps) {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Hero Section */}
      <section className="bg-bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">{title}</h1>
          <p className="text-text-secondary text-center text-xl max-w-3xl mx-auto mb-8">
            {description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {downloadLinks.windows && (
              <a href={downloadLinks.windows} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-brand hover:bg-brand/80">
                  Download for Windows
                </Button>
              </a>
            )}
            {downloadLinks.mac && (
              <a href={downloadLinks.mac} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-brand hover:bg-brand/80">
                  Download for Mac
                </Button>
              </a>
            )}
            {downloadLinks.web && (
              <a href={downloadLinks.web} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-brand hover:bg-brand/80">
                  Launch Web Platform
                </Button>
              </a>
            )}
            {downloadLinks.mobile && (
              <a href={downloadLinks.mobile} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-brand hover:bg-brand/80">
                  Get Mobile App
                </Button>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">{children}</div>

      {/* CTA Section */}
      <section className="bg-bg-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Trading?</h3>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Join traders worldwide on our professional trading platform
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/register" className="inline-block">
              <Button size="lg" className="bg-brand hover:bg-brand/80">
                Create Free Account
              </Button>
            </a>
            <a href="/demo" className="inline-block">
              <Button
                size="lg"
                variant="outline"
                className="border-brand text-brand hover:bg-brand/10"
              >
                Try Demo Account
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
