/**
 * @version v1.0.0
 * Terms of Service Page
 */
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Brain } from 'lucide-react';
import { useBranding } from '../hooks/useBranding';
import { BrandedIcon } from '../components/BrandedIcon';

interface TabContent {
  id: string;
  title: string;
  icon: React.ReactNode;
  file: string;
  content: string;
}

export function TOS() {
  const { config: branding } = useBranding();
  const [activeTab, setActiveTab] = useState('terms');
  const [tabs, setTabs] = useState<TabContent[]>([
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: <FileText size={18} />,
      file: '/legal/terms-of-service.md',
      content: ''
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: <Shield size={18} />,
      file: '/legal/privacy-policy.md',
      content: ''
    },
    {
      id: 'ai-ethics',
      title: 'AI Ethics',
      icon: <Brain size={18} />,
      file: '/legal/ai-code-of-conduct.md',
      content: ''
    }
  ]);

  // Load content for all tabs
  useEffect(() => {
    const loadAllContent = async () => {
      const updatedTabs = await Promise.all(
        tabs.map(async (tab) => {
          try {
            const response = await fetch(tab.file);
            const content = await response.text();
            return { ...tab, content };
          } catch (error) {
            console.error(`Error loading ${tab.file}:`, error);
            return { ...tab, content: `Error loading ${tab.title} content` };
          }
        })
      );
      setTabs(updatedTabs);
    };

    loadAllContent();
  }, []);

  // Check URL hash for direct navigation
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && tabs.some(tab => tab.id === hash)) {
      setActiveTab(hash);
    }
  }, [tabs]);

  // Update URL hash when tab changes
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    window.history.pushState(null, '', `#${tabId}`);
  };

  const activeTabContent = tabs.find(tab => tab.id === activeTab);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gray-950 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-center justify-start">
            <div className="flex items-center space-x-3 sm:space-x-4">
              {branding?.app.icon && (
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                  <BrandedIcon config={branding.app.icon} size={48} />
                </div>
              )}
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  {branding?.app.name || 'App'}
                </h1>
                <p className="text-gray-400 text-sm mt-1 sm:mt-0">
                  Terms, Privacy & AI Ethics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation - Mobile First */}
      <div className="bg-gray-950 border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Tab Navigation - Horizontal Scroll */}
          <div className="flex overflow-x-auto scrollbar-hide px-4 sm:px-6">
            <nav className="flex space-x-1 min-w-full sm:min-w-0" aria-label="Legal Documents">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center space-x-2 py-3 px-4 border-b-2 font-medium text-sm transition-colors whitespace-nowrap flex-shrink-0 ${
                    activeTab === tab.id
                      ? 'border-blue-400 text-blue-400 bg-gray-700/50'
                      : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-700'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden xs:inline">{tab.title}</span>
                  <span className="xs:hidden">
                    {tab.id === 'terms' ? 'Terms' : 
                     tab.id === 'privacy' ? 'Privacy' : 'AI Ethics'}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-950 rounded-lg shadow-2xl border border-gray-800"
        >
          <div className="p-4 sm:p-6 lg:p-8">
            {activeTabContent ? (
              <div className="prose prose-invert prose-sm sm:prose-base max-w-none">
                {/* Tab Title for Mobile */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="text-blue-400">
                      {activeTabContent.icon}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white m-0">
                      {activeTabContent.title}
                    </h2>
                  </div>
                  <div className="w-full h-px bg-gradient-to-r from-blue-400 to-purple-400"></div>
                </div>

                {/* Content */}
                <div className="text-gray-200 leading-relaxed">
                  <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed text-gray-200 bg-transparent border-none p-0 overflow-x-auto">
                    {activeTabContent.content || (
                      <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
                        <span className="ml-3 text-gray-400">Loading content...</span>
                      </div>
                    )}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
                <p className="text-gray-400">Loading content...</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="bg-black border-t border-gray-900 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              {branding?.app.icon && (
                <div className="w-8 h-8">
                  <BrandedIcon config={branding.app.icon} size={32} />
                </div>
              )}
              <span className="text-lg font-semibold text-white">
                {branding?.app.name || 'App'}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-2">
              © 2025 {branding?.app.name || 'App'}. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}