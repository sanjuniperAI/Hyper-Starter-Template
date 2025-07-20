/**
 * @version v1.0.0
 * Main App Component - HYPER Starter Template
 */
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { Dev } from './pages/Dev';
import { TOS } from './pages/TOS';
import { useTheme } from './hooks/useTheme';
import { ROUTES } from './config/constants';

function App() {
  const { theme } = useTheme();

  // Initialize theme on app load
  useEffect(() => {
    document.documentElement.classList.add(theme);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path={ROUTES.SETTINGS} element={<Settings />} />
          <Route path={ROUTES.DEV} element={<Dev />} />
          <Route path={ROUTES.TOS} element={<TOS />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;