/**
 * @version v1.0.0
 * Progressive Web App Hook
 */
import { useState, useEffect } from 'react';
import { useBranding } from './useBranding';

export interface PWAStatus {
  isInstalled: boolean;
  isInstallable: boolean;
  isLoading: boolean;
  isIOS: boolean;
  install: () => Promise<void>;
}

export function usePWA(): PWAStatus {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isIOS, setIsIOS] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const { config: branding } = useBranding();

  useEffect(() => {
    // Detect iOS device
    const detectIOS = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isIOSDevice = /iphone|ipad|ipod/.test(userAgent) || 
                         (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      setIsIOS(isIOSDevice);
      return isIOSDevice;
    };

    const isIOSDevice = detectIOS();

    const checkPWAStatus = () => {
      // Check if app is running in standalone mode (PWA installed)
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      
      // iOS Safari specific check
      const isIOSStandalone = (window.navigator as any).standalone === true;
      
      // Android TWA check
      const isAndroidTWA = document.referrer.includes('android-app://');
      
      // Check if running in browser with PWA display mode
      const isDisplayStandalone = window.matchMedia('(display-mode: standalone)').matches;
      
      const installed = isStandalone || isIOSStandalone || isAndroidTWA || isDisplayStandalone;
      
      setIsInstalled(installed);
      setIsLoading(false);
      
      console.log('PWA Status:', {
        isStandalone,
        isIOSStandalone,
        isAndroidTWA,
        isDisplayStandalone,
        installed,
        isIOSDevice
      });
    };

    // Check PWA status immediately
    checkPWAStatus();

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
      console.log('PWA install prompt available');
    };

    // Listen for appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      console.log('PWA installed successfully');
    };

    // Listen for display mode changes
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      setIsInstalled(e.matches);
      console.log('Display mode changed:', e.matches);
    };

    // Add event listeners
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    mediaQuery.addEventListener('change', handleDisplayModeChange);

    // Cleanup
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener('change', handleDisplayModeChange);
    };
  }, []);

  const install = async (): Promise<void> => {
    if (!deferredPrompt) {
      console.log('No install prompt available');
      return;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log(`User accepted the install prompt for ${branding?.app.name || 'app'}`);
      } else {
        console.log(`User dismissed the install prompt for ${branding?.app.name || 'app'}`);
      }
      
      setDeferredPrompt(null);
      setIsInstallable(false);
    } catch (error) {
      console.error(`Error during PWA installation for ${branding?.app.name || 'app'}:`, error);
    }
  };

  return {
    isInstalled,
    isInstallable,
    isLoading,
    isIOS,
    install
  };
}