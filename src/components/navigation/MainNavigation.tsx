import { Link } from 'react-router-dom';
import { Menu, Button } from '@mantine/core';
import NavigationDropdown from './NavigationDropdown';
import { mainMenuItems, topMenuItems } from './navigationConfig';

export default function MainNavigation() {
  return (
    <div className="w-full">
      {/* Top Bar - Green Background */}
      <div className="bg-brand text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Left: Client, Partners, Blog */}
          <div className="flex gap-6">
            {topMenuItems.map((item) => (
              <Link
                key={item.label}
                to={item.path || '#'}
                className="text-sm hover:text-white/80 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right: Language, Login */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <img src="/images/icons/languages.svg" alt="Language" className="w-4 h-4" />
              <select className="bg-transparent text-sm border-none focus:ring-0">
                <option value="en">EN</option>
                <option value="es">ES</option>
                <option value="zh">中文</option>
              </select>
            </div>
            <Link to="/login" className="text-sm hover:text-white/80 transition-colors">
              Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation - White Background */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 flex justify-between items-center h-16">
          {/* Left: Logo + Navigation */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex-shrink-0">
              <img src="/images/tradex-pro-logo.svg" alt="TradeX Pro" className="h-8" />
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {mainMenuItems.map((item) => (
                <div key={item.label} className="relative">
                  {item.items ? (
                    <Menu>
                      <Menu.Target>
                        <button className="text-text-dark hover:text-brand transition-colors px-2 py-1">
                          {item.label}
                        </button>
                      </Menu.Target>
                      <NavigationDropdown items={item.items} />
                    </Menu>
                  ) : (
                    <Link
                      to={item.path || '#'}
                      className="text-text-dark hover:text-brand transition-colors px-2 py-1"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/demo">
              <Button
                variant="outline"
                className="border-brand text-brand hover:bg-brand hover:text-white transition-colors"
              >
                Try Free Demo
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-brand hover:bg-brand-secondary text-white transition-colors">
                Start Trading
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
