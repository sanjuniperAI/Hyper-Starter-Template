/**
 * @version v1.0.0
 * Main Layout Component
 */
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Settings, Code } from 'lucide-react';
import { useSession } from '../hooks/useSession';
import { ThemeToggle } from './ThemeToggle';
import { SessionErrorModal } from './SessionErrorModal';
import { LoadingSpinner } from './LoadingSpinner';
import { DebugPanel } from './DebugPanel';

export function Layout() {
  const location = useLocation();
  const { isLoading, error } = useSession();
  const isHomePage = location.pathname === '/';
  const isDevMode = new URLSearchParams(location.search).get('dev') === 'true';

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

      {/* Main content */}
      <main>
        <Outlet />
      </main>

      {/* Global components */}
      {error && <SessionErrorModal />}
      {isDevMode && <DebugPanel />}
    </div>
  );
}