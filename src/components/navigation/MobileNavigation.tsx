import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Drawer, Collapse } from '@mantine/core';
import { mainMenuItems, topMenuItems } from './navigationConfig';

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
      <button className="lg:hidden text-text-dark p-2" onClick={() => setOpened(true)}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size="100%"
        className="lg:hidden"
        classNames={{
          content: 'bg-white',
        }}
      >
        <div className="p-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <Link to="/" className="flex-shrink-0" onClick={() => setOpened(false)}>
              <img src="/images/tradex-pro-logo.svg" alt="TradeX Pro" className="h-8" />
            </Link>
            <button className="text-text-dark p-2" onClick={() => setOpened(false)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <Link to="/demo" className="flex-1" onClick={() => setOpened(false)}>
              <Button
                variant="outline"
                className="w-full border-brand text-brand hover:bg-brand hover:text-white"
              >
                Try Free Demo
              </Button>
            </Link>
            <Link to="/register" className="flex-1" onClick={() => setOpened(false)}>
              <Button className="w-full bg-brand hover:bg-brand-secondary text-white">
                Start Trading
              </Button>
            </Link>
          </div>

          {/* Main Navigation */}
          <div className="flex flex-col gap-6">
            {mainMenuItems.map((item) => (
              <div key={item.label}>
                {item.items ? (
                  <>
                    <button
                      className="w-full text-left text-lg font-semibold text-text-dark mb-4"
                      onClick={() => toggleExpanded(item.label)}
                    >
                      <div className="flex justify-between items-center">
                        {item.label}
                        <svg
                          className={`w-4 h-4 transition-transform ${
                            expandedItems.includes(item.label) ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </button>
                    <Collapse in={expandedItems.includes(item.label)}>
                      <div className="ml-4 flex flex-col gap-4">
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.label}
                            to={subItem.path || '#'}
                            className="text-text-secondary hover:text-brand"
                            onClick={() => setOpened(false)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </Collapse>
                  </>
                ) : (
                  <Link
                    to={item.path || '#'}
                    className="text-lg font-semibold text-text-dark hover:text-brand"
                    onClick={() => setOpened(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Top Menu Items */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              {topMenuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path || '#'}
                  className="text-text-dark hover:text-brand"
                  onClick={() => setOpened(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Language Selector */}
          <div className="mt-8 flex items-center gap-2">
            <img src="/images/icons/languages.svg" alt="Language" className="w-4 h-4" />
            <select className="bg-transparent text-text-dark border-none focus:ring-0">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="zh">中文</option>
            </select>
          </div>
        </div>
      </Drawer>
    </>
  );
}
