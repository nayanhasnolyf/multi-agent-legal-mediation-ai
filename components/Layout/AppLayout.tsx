import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Home, FileText, Bookmark, Settings, HelpCircle, MessageSquare } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import Navigation from './Navigation';

const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { state } = useAppContext();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Mediation Chat';
      case '/scenario':
        return 'Scenario Wizard';
      case '/articles':
        return 'Article Explorer';
      case '/bookmarks':
        return 'Saved Reports';
      case '/settings':
        return 'Settings';
      case '/help':
        return 'Help & Tutorial';
      default:
        return 'NayAI — Justina';
    }
  };

  return (
    <div className={`min-h-screen ${state.settings.theme === 'dark' ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        {/* Mobile Header */}
        <header className="lg:hidden bg-blue-700 dark:bg-blue-800 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1 rounded-md hover:bg-blue-600 transition-colors"
                aria-label="Toggle menu"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
            </div>
            <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-blue-900">
              J
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Sidebar */}
          <aside className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-gray-50 dark:bg-gray-800 transform transition-transform duration-300 ease-in-out
            lg:relative lg:translate-x-0 lg:block
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}>
            <div className="flex flex-col h-full">
              {/* Logo */}
              <div className="p-6 bg-blue-700 dark:bg-blue-800 text-white lg:block hidden">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-blue-900">
                    J
                  </div>
                  <div>
                    <h1 className="text-xl font-bold">NayAI</h1>
                    <p className="text-blue-200 text-sm">Justina Mediator</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4">
                <Navigation onNavigate={() => setSidebarOpen(false)} />
              </nav>

              {/* Status indicator */}
              {state.currentSession && (
                <div className="p-4 border-t dark:border-gray-700">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      Mediation in Progress
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                      {state.currentSession.agents.filter(a => a.status === 'complete').length} / {state.currentSession.agents.length} agents complete
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Mobile overlay */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main content */}
          <main className="flex-1 min-h-screen">
            <div className="h-full">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;