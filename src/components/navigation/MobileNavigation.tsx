import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Drawer, Collapse } from '@mantine/core';
import { mainMenuItems, utilityNavItems, languageOptions } from './navigationConfig';

export default function MobileNavigation() {
  const [opened, setOpened] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  return (
    <>
      <button
        className="lg:hidden p-2 -mr-2 text-text-primary hover:text-brand transition-colors"
        onClick={() => setOpened(true)}
      >
        <span className="material-icons text-2xl">menu</span>
      </button>

      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size="100%"
        className="lg:hidden"
        classNames={{
          content: 'bg-bg-primary',
        }}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border-color">
            <Link to="/" className="flex-shrink-0" onClick={() => setOpened(false)}>
              <img src="/images/ic-markets-logo.svg" alt="IC Markets" className="h-8" />
            </Link>
            <button
              onClick={() => setOpened(false)}
              className="p-2 text-text-primary hover:text-brand transition-colors"
            >
              <span className="material-icons text-2xl">close</span>
            </button>
          </div>

          {/* Navigation Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Main Menu */}
            <div className="p-4 space-y-6">
              {mainMenuItems.map((item) => (
                <div key={item.label} className="space-y-3">
                  <button
                    className="w-full flex justify-between items-center text-lg font-semibold text-text-primary"
                    onClick={() => toggleExpanded(item.label)}
                  >
                    {item.label}
                    <span
                      className={`material-icons transition-transform ${
                        expandedItems.includes(item.label) ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <Collapse in={expandedItems.includes(item.label)}>
                    <div className="pl-4 space-y-3">
                      {item.items?.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.path || '#'}
                          className="block py-2 text-text-secondary hover:text-brand transition-colors"
                          onClick={() => setOpened(false)}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </Collapse>
                </div>
              ))}
            </div>

            {/* Utility Links */}
            <div className="p-4 border-t border-border-color">
              <div className="grid grid-cols-2 gap-4">
                {utilityNavItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path || '#'}
                    className="text-text-secondary hover:text-brand transition-colors"
                    onClick={() => setOpened(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Language Selector */}
            <div className="p-4 border-t border-border-color">
              <button className="flex items-center gap-2 text-text-secondary">
                <span className="material-icons">language</span>
                <span>EN</span>
                <span className="material-icons">expand_more</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 space-y-3 border-t border-border-color">
            <Link to="/demo" onClick={() => setOpened(false)}>
              <Button
                variant="outline"
                className="w-full border-2 border-brand text-brand hover:bg-brand hover:text-white transition-all duration-200 font-semibold"
              >
                Try Free Demo
              </Button>
            </Link>
            <Link to="/register" onClick={() => setOpened(false)}>
              <Button className="w-full bg-brand hover:bg-brand-secondary text-white transition-all duration-200 font-semibold">
                Start Trading
              </Button>
            </Link>
          </div>
        </div>
      </Drawer>
    </>
  );
}
