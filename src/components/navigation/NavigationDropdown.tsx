import { Menu } from '@mantine/core';
import { Link } from 'react-router-dom';
import { MenuItem } from './navigationConfig';

interface NavigationDropdownProps {
  items: MenuItem[];
}

export default function NavigationDropdown({ items }: NavigationDropdownProps) {
  return (
    <Menu.Dropdown className="bg-bg-secondary border border-border-color rounded-lg shadow-lg min-w-[200px] p-2">
      {items.map((item) => (
        <Menu.Item
          key={item.label}
          component={Link}
          to={item.path || '#'}
          className="hover:bg-bg-tertiary rounded px-4 py-2 text-text-primary"
        >
          {item.label}
        </Menu.Item>
      ))}
    </Menu.Dropdown>
  );
}
