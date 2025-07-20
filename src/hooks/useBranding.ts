/**
 * @version v1.0.0
 * Branding Configuration Hook
 */
import { useState, useEffect } from 'react';
import brandingConfigJson from '../config/branding.json';

export interface BrandingConfig {
  app: {
    name: string;
    subtitle: string;
    icon: {
      type: 'lucide' | 'image';
      name: string;
      _note?: string;
    };
  };
  fonts: {
    google: string;
    primary: string;
    secondary: string;
    _note?: string;
  };
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    _note?: string;
  };
  buttons: {
    primary: {
      background: string;
      text: string;
      hoverBackground: string;
      hoverText: string;
    };
    secondary: {
      background: string;
      text: string;
      hoverBackground: string;
      hoverText: string;
      border: string;
    };
    _note?: string;
  };
  backgrounds: {
    _note?: string;
    mobile: BackgroundConfig;
    desktop: {
      left: BackgroundConfig;
      right: BackgroundConfig;
    };
  };
}

export interface BackgroundConfig {
  type: 'color' | 'gradient' | 'image' | 'video';
  value: string;
  overlay?: {
    type: 'color' | 'gradient';
    value: string;
    blur?: number;
  };
  blur?: number;
  _note?: string;
}

export function useBranding() {
  const [config, setConfig] = useState<BrandingConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setConfig(brandingConfigJson as BrandingConfig);
      
      // Apply CSS variables for colors
      if (brandingConfigJson.colors) {
        const root = document.documentElement;
        root.style.setProperty('--color-primary', brandingConfigJson.colors.primary);
        root.style.setProperty('--color-secondary', brandingConfigJson.colors.secondary);
        root.style.setProperty('--color-background', brandingConfigJson.colors.background);
        root.style.setProperty('--color-surface', brandingConfigJson.colors.surface);
        root.style.setProperty('--color-text-primary', brandingConfigJson.colors.text.primary);
        root.style.setProperty('--color-text-secondary', brandingConfigJson.colors.text.secondary);
        root.style.setProperty('--color-text-muted', brandingConfigJson.colors.text.muted);
      }
      
      // Apply CSS variables for buttons
      if (brandingConfigJson.buttons) {
        const root = document.documentElement;
        root.style.setProperty('--button-primary-bg', brandingConfigJson.buttons.primary.background);
        root.style.setProperty('--button-primary-text', brandingConfigJson.buttons.primary.text);
        root.style.setProperty('--button-primary-hover-bg', brandingConfigJson.buttons.primary.hoverBackground);
        root.style.setProperty('--button-primary-hover-text', brandingConfigJson.buttons.primary.hoverText);
        root.style.setProperty('--button-secondary-bg', brandingConfigJson.buttons.secondary.background);
        root.style.setProperty('--button-secondary-text', brandingConfigJson.buttons.secondary.text);
        root.style.setProperty('--button-secondary-hover-bg', brandingConfigJson.buttons.secondary.hoverBackground);
        root.style.setProperty('--button-secondary-hover-text', brandingConfigJson.buttons.secondary.hoverText);
        root.style.setProperty('--button-secondary-border', brandingConfigJson.buttons.secondary.border);
      }
      
      // Apply Google Fonts
      if (brandingConfigJson.fonts?.google) {
        const existingFontLink = document.querySelector('link[data-font="google"]');
        if (existingFontLink) {
          existingFontLink.remove();
        }
        
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = brandingConfigJson.fonts.google;
        link.setAttribute('data-font', 'google');
        document.head.appendChild(link);
      }
      
      setIsLoading(false);
    } catch (e) {
      setError('Failed to load branding configuration.');
      setIsLoading(false);
      console.error(e);
    }
  }, []);

  return { config, isLoading, error };
}