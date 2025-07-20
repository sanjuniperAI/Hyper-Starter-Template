/**
 * @version v1.0.0
 * Developer Debug Panel Component
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bug, 
  X, 
  Database, 
  Globe, 
  Trash2, 
  RefreshCw, 
  Eye, 
  EyeOff,
  Copy,
  Check,
  AlertTriangle,
  Info,
  MapPin,
  Code,
  Terminal,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useSession } from '../hooks/useSession';
import { useLocation } from 'react-router-dom';
import { Button } from './Button';

interface ConsoleError {
  message: string;
  stack?: string;
  timestamp: Date;
  type: 'error' | 'warn' | 'info';
}

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('session');
  const [consoleErrors, setConsoleErrors] = useState<ConsoleError[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  const { session, isLoading, error } = useSession();
  const location = useLocation();

  // Monitor console errors
  useEffect(() => {
    const originalError = console.error;
    const originalWarn = console.warn;
    const originalInfo = console.info;

    console.error = (...args) => {
      setConsoleErrors(prev => [...prev, {
        message: args.join(' '),
        timestamp: new Date(),
        type: 'error'
      }]);
      originalError(...args);
    };

    console.warn = (...args) => {
      setConsoleErrors(prev => [...prev, {
        message: args.join(' '),
        timestamp: new Date(),
        type: 'warn'
      }]);
      originalWarn(...args);
    };

    console.info = (...args) => {
      setConsoleErrors(prev => [...prev, {
        message: args.join(' '),
        timestamp: new Date(),
        type: 'info'
      }]);
      originalInfo(...args);
    };

    return () => {
      console.error = originalError;
      console.warn = originalWarn;
      console.info = originalInfo;
    };
  }, []);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const clearSession = () => {
    localStorage.removeItem('hyper_session');
    localStorage.removeItem('hyper_user');
    localStorage.removeItem('hyper_subscription');
    localStorage.removeItem('device_fingerprint');
    window.location.reload();
  };

  const clearConsoleErrors = () => {
    setConsoleErrors([]);
  };

  const getLocalStorageData = () => {
    const keys = ['hyper_session', 'hyper_user', 'hyper_subscription', 'device_fingerprint', 'theme'];
    const data: Record<string, any> = {};
    
    keys.forEach(key => {
      const value = localStorage.getItem(key);
      try {
        data[key] = value ? JSON.parse(value) : null;
      } catch {
        data[key] = value;
      }
    });
    
    return data;
  };

  const getEnvironmentInfo = () => {
    return {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine,
      screen: `${screen.width}x${screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      url: window.location.href,
      referrer: document.referrer || 'Direct',
      timestamp: new Date().toISOString()
    };
  };

  const getRouteInfo = () => {
    return {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      state: location.state,
      key: location.key
    };
  };

  const tabs = [
    { id: 'session', label: 'Session', icon: Wifi },
    { id: 'storage', label: 'Storage', icon: Database },
    { id: 'routes', label: 'Routes', icon: MapPin },
    { id: 'console', label: 'Console', icon: Terminal },
    { id: 'env', label: 'Environment', icon: Globe }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'session':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Hyper Connect Status</h3>
              <div className={`flex items-center space-x-2 px-2 py-1 rounded-full text-xs ${
                isLoading ? 'bg-yellow-100 text-yellow-800' :
                session ? 'bg-green-100 text-green-800' :
                'bg-red-100 text-red-800'
              }`}>
                {isOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
                <span>{isLoading ? 'Loading' : session ? 'Connected' : 'Disconnected'}</span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                <div className="flex items-center space-x-2 text-red-800 dark:text-red-200 text-sm">
                  <AlertTriangle size={16} />
                  <span className="font-medium">Error</span>
                </div>
                <p className="text-red-700 dark:text-red-300 text-sm mt-1">{error}</p>
              </div>
            )}

            {session && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Session Data</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(JSON.stringify(session, null, 2), 'session')}
                    className="text-xs"
                  >
                    {copied === 'session' ? <Check size={12} /> : <Copy size={12} />}
                  </Button>
                </div>
                <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto max-h-32">
                  {JSON.stringify(session, null, 2)}
                </pre>
              </div>
            )}

            <div className="flex space-x-2">
              <Button size="sm" onClick={clearSession} variant="outline" className="text-red-600">
                <Trash2 size={14} className="mr-1" />
                Clear Session
              </Button>
              <Button size="sm" onClick={() => window.location.reload()} variant="outline">
                <RefreshCw size={14} className="mr-1" />
                Reload
              </Button>
            </div>
          </div>
        );

      case 'storage':
        const storageData = getLocalStorageData();
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Local Storage</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(JSON.stringify(storageData, null, 2), 'storage')}
                className="text-xs"
              >
                {copied === 'storage' ? <Check size={12} /> : <Copy size={12} />}
              </Button>
            </div>

            <div className="space-y-2">
              {Object.entries(storageData).map(([key, value]) => (
                <div key={key} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{key}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(JSON.stringify(value, null, 2), key)}
                      className="text-xs"
                    >
                      {copied === key ? <Check size={12} /> : <Copy size={12} />}
                    </Button>
                  </div>
                  <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto max-h-20">
                    {value ? JSON.stringify(value, null, 2) : 'null'}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        );

      case 'routes':
        const routeInfo = getRouteInfo();
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Route Information</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(JSON.stringify(routeInfo, null, 2), 'routes')}
                className="text-xs"
              >
                {copied === 'routes' ? <Check size={12} /> : <Copy size={12} />}
              </Button>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto">
                {JSON.stringify(routeInfo, null, 2)}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Available Routes:</span>
                <ul className="mt-1 space-y-1 text-xs text-gray-600 dark:text-gray-400">
                  <li>/ - Home</li>
                  <li>/settings - Settings</li>
                  <li>/dev - Developer Tools</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'console':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Console Logs</h3>
              <div className="flex space-x-2">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {consoleErrors.length} entries
                </span>
                <Button size="sm" variant="outline" onClick={clearConsoleErrors} className="text-xs">
                  <Trash2 size={12} className="mr-1" />
                  Clear
                </Button>
              </div>
            </div>

            <div className="space-y-2 max-h-64 overflow-auto">
              {consoleErrors.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
                  No console messages captured
                </div>
              ) : (
                consoleErrors.map((log, index) => (
                  <div key={index} className={`rounded-lg p-2 text-xs ${
                    log.type === 'error' ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800' :
                    log.type === 'warn' ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800' :
                    'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-medium ${
                        log.type === 'error' ? 'text-red-800 dark:text-red-200' :
                        log.type === 'warn' ? 'text-yellow-800 dark:text-yellow-200' :
                        'text-blue-800 dark:text-blue-200'
                      }`}>
                        {log.type.toUpperCase()}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {log.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p className={`${
                      log.type === 'error' ? 'text-red-700 dark:text-red-300' :
                      log.type === 'warn' ? 'text-yellow-700 dark:text-yellow-300' :
                      'text-blue-700 dark:text-blue-300'
                    }`}>
                      {log.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        );

      case 'env':
        const envInfo = getEnvironmentInfo();
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">Environment</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(JSON.stringify(envInfo, null, 2), 'env')}
                className="text-xs"
              >
                {copied === 'env' ? <Check size={12} /> : <Copy size={12} />}
              </Button>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
              <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto max-h-64">
                {JSON.stringify(envInfo, null, 2)}
              </pre>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Only show in dev mode
  const urlParams = new URLSearchParams(window.location.search);
  const isDevMode = urlParams.get('dev') === 'true';

  if (!isDevMode) return null;

  return (
    <>
      {/* Floating Debug Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 w-12 h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg flex items-center justify-center"
        title="Debug Panel"
      >
        <Bug size={20} />
      </motion.button>

      {/* Debug Panel Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Bug className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Debug Panel</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Developer Tools & Diagnostics</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={16} />
                </Button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 dark:border-gray-700">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    <tab.icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="p-4 overflow-auto max-h-96">
                {renderTabContent()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}