import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import AppLayout from './components/Layout/AppLayout';
import ChatInterface from './components/Chat/ChatInterface';
import ScenarioWizard from './components/Scenario/ScenarioWizard';
import ArticleExplorer from './components/Articles/ArticleExplorer';
import SavedReports from './components/Bookmarks/SavedReports';
import SettingsPage from './components/Settings/SettingsPage';
import HelpPage from './components/Help/HelpPage';

// Component to handle pre-filled queries from navigation state
const ChatWithState: React.FC = () => {
  const location = useLocation();
  const state = location.state as { prefilledQuery?: string } | null;

  useEffect(() => {
    if (state?.prefilledQuery) {
      // This would typically be handled by the ChatInterface component
      // For now, we'll just log it
      console.log('Pre-filled query:', state.prefilledQuery);
    }
  }, [state]);

  return <ChatInterface />;
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<ChatWithState />} />
              <Route path="scenario" element={<ScenarioWizard />} />
              <Route path="articles" element={<ArticleExplorer />} />
              <Route path="bookmarks" element={<SavedReports />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="help" element={<HelpPage />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;