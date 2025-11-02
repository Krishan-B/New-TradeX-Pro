import { Link } from 'react-router-dom';
import { Menu, Button } from '@mantine/core';
import { mainMenuItems, utilityNavItems, languageOptions } from './navigationConfig';

export default function MainNavigation() {
  return (
    <div className="w-full">
      {/* Utility Navigation */}
      <div className="bg-bg-primary text-text-secondary text-sm py-2 border-b border-border-color">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Left: Utility Links */}
          <div className="flex gap-6">
            {utilityNavItems.map((item) => (
              <Link
                key={item.label}
                to={item.path || '#'}
                className="hover:text-brand transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right: Language Selector & Client Login */}
          <div className="flex items-center gap-6">
            <Menu>
              <Menu.Target>
                <button className="flex items-center gap-2 hover:text-brand transition-colors duration-200">
                  <span className="material-icons text-base">language</span>
                  <span>EN</span>
                  <span className="material-icons text-base">expand_more</span>
                </button>
              </Menu.Target>
              <Menu.Dropdown className="bg-bg-secondary border border-border-color">
                {languageOptions.map((lang) => (
                  <Menu.Item key={lang.code} className="text-text-primary hover:bg-bg-tertiary">
                    {lang.label}
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>

            <Link
              to="/login"
              className="flex items-center gap-2 hover:text-brand transition-colors duration-200"
            >
              <span className="material-icons text-base">person</span>
              <span>Client Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-bg-primary border-b border-border-color">
        <div className="container mx-auto px-4 flex justify-between items-center h-20">
          {/* Left: Logo + Navigation */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex-shrink-0">
              <img src="/images/ic-markets-logo.svg" alt="IC Markets" className="h-8" />
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {mainMenuItems.map((item) => (
                <div key={item.label} className="relative group">
                  <Menu>
                    <Menu.Target>
                      <button className="text-text-primary hover:text-brand transition-colors duration-200 px-2 py-1 flex items-center gap-1">
                        {item.label}
                        <span className="material-icons text-base">expand_more</span>
                      </button>
                    </Menu.Target>
                    <Menu.Dropdown className="bg-bg-secondary border border-border-color mt-2">
                      {item.items?.map((subItem) => (
                        <Menu.Item
                          key={subItem.label}
                          component={Link}
                          to={subItem.path || '#'}
                          className="text-text-primary hover:text-brand hover:bg-bg-tertiary transition-colors duration-200 py-3 px-4"
                        >
                          {subItem.label}
                        </Menu.Item>
                      ))}
                    </Menu.Dropdown>
                  </Menu>
                </div>
              ))}
            </nav>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/demo">
              <Button
                variant="outline"
                className="border-2 border-brand text-brand hover:bg-brand hover:text-white transition-all duration-200 font-semibold px-6 py-2 rounded"
              >
                Try Free Demo
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-brand hover:bg-brand-secondary text-white transition-all duration-200 font-semibold px-6 py-2 rounded">
                Start Trading
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
