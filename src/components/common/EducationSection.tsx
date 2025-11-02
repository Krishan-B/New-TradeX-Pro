import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

interface EducationalResource {
  type: 'webinar' | 'course' | 'guide';
  title: string;
  description: string;
  duration?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  link: string;
}

const educationalResources: EducationalResource[] = [
  {
    type: 'webinar',
    title: 'Introduction to Forex Trading',
    description: 'Learn the basics of forex trading and how to analyze currency pairs.',
    duration: '45 mins',
    level: 'Beginner',
    image: '/images/education/forex-basics.webp',
    link: '/education/forex-basics',
  },
  {
    type: 'course',
    title: 'Technical Analysis Masterclass',
    description: 'Master chart patterns, indicators, and technical analysis tools.',
    duration: '4 hours',
    level: 'Intermediate',
    image: '/images/education/technical-analysis.webp',
    link: '/education/technical-analysis',
  },
  {
    type: 'guide',
    title: 'Risk Management Strategies',
    description: 'Essential risk management techniques for successful trading.',
    level: 'Advanced',
    image: '/images/education/risk-management.webp',
    link: '/education/risk-management',
  },
];

interface EducationSectionProps {
  className?: string;
}

export const EducationSection = ({ className = '' }: EducationSectionProps) => {
  return (
    <div className={`space-y-16 ${className}`}>
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4">Trading Education</h2>
        <p className="text-lg text-text-secondary">
          Enhance your trading knowledge with our comprehensive educational resources, webinars, and
          expert-led courses.
        </p>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {educationalResources.map((resource) => (
          <div
            key={resource.title}
            className="group border border-border-color rounded-lg overflow-hidden hover:border-brand transition-colors duration-200"
          >
            {/* Resource Image */}
            <div className="relative aspect-video">
              <img
                src={resource.image}
                alt={resource.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 to-transparent" />

              {/* Resource Type Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-brand/20 text-brand px-3 py-1 rounded-full text-sm font-medium">
                  {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                </span>
              </div>

              {/* Level Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-bg-secondary/80 text-text-secondary px-3 py-1 rounded-full text-sm">
                  {resource.level}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-semibold group-hover:text-brand transition-colors duration-200">
                {resource.title}
              </h3>

              <p className="text-text-secondary">{resource.description}</p>

              {resource.duration && (
                <div className="flex items-center gap-2 text-text-secondary">
                  <span className="material-icons text-base">schedule</span>
                  <span className="text-sm">{resource.duration}</span>
                </div>
              )}

              <Link to={resource.link}>
                <Button variant="ghost" className="w-full justify-center group-hover:text-brand">
                  Learn More
                  <span className="material-icons ml-2">arrow_forward</span>
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Trading Guides */}
        <div className="p-8 border border-border-color rounded-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="material-icons text-brand text-2xl">menu_book</span>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-2">Trading Guides</h4>
              <p className="text-text-secondary mb-4">
                Access our comprehensive library of trading guides, from basic concepts to advanced
                strategies.
              </p>
              <Link to="/education/guides">
                <Button variant="ghost">
                  Browse Guides
                  <span className="material-icons ml-2">chevron_right</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Live Webinars */}
        <div className="p-8 border border-border-color rounded-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="material-icons text-brand text-2xl">video_camera_front</span>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-2">Live Webinars</h4>
              <p className="text-text-secondary mb-4">
                Join our expert traders for live market analysis and trading insights.
              </p>
              <Link to="/education/webinars">
                <Button variant="ghost">
                  View Schedule
                  <span className="material-icons ml-2">chevron_right</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
