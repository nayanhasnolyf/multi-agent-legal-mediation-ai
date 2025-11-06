import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, Bookmark, Settings, HelpCircle, Shuffle } from 'lucide-react';

interface NavigationProps {
  onNavigate: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const navItems = [
    { path: '/', icon: Home, label: 'Mediation Chat', exact: true },
    { path: '/scenario', icon: Shuffle, label: 'Scenario Wizard' },
    { path: '/articles', icon: FileText, label: 'Article Explorer' },
    { path: '/bookmarks', icon: Bookmark, label: 'Saved Reports' },
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/help', icon: HelpCircle, label: 'Help & Tutorial' },
  ];

  return (
    <ul className="space-y-2">
      {navItems.map((item) => (
        <li key={item.path}>
          <NavLink
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) => `
              flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors
              ${isActive 
                ? 'bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }
            `}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default Navigation;