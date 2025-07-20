/**
 * @version v1.0.0
 * PWA Manifest Dynamic Generation Hook
 */
import { useEffect } from 'react';
import { useBranding } from './useBranding';

export function usePWAManifest() {
  const { config: branding } = useBranding();

  useEffect(() => {
    if (!branding) return;

    // Generate dynamic manifest
    const manifest = {
      name: branding.app.name,
      short_name: branding.app.name,
      description: branding.app.subtitle,
      start_url: "/",
      display: "standalone",
      background_color: branding.colors.background,
      theme_color: branding.colors.primary,
      orientation: "portrait-primary",
      scope: "/",
      categories: ["productivity", "utilities"],
      lang: "en",
      dir: "ltr",
      icons: [
        {
          src: branding.app.icon.type === 'image' ? branding.app.icon.name : "/hyper_assets/icon-light.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "maskable any"
        },
        {
          src: branding.app.icon.type === 'image' ? branding.app.icon.name : "/hyper_assets/icon-light.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable any"
        }
      ]
    };

    // Update manifest link
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) {
      const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
      const manifestUrl = URL.createObjectURL(manifestBlob);
      manifestLink.setAttribute('href', manifestUrl);
    }

    // Update meta tags
    updateMetaTag('theme-color', branding.colors.primary);
    updateMetaTag('apple-mobile-web-app-title', branding.app.name);
    updateMetaTag('application-name', branding.app.name);
    updateMetaTag('description', branding.app.subtitle);
    
    // Update apple-touch-icon
    const appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (appleTouchIcon && branding.app.icon.type === 'image') {
      appleTouchIcon.setAttribute('href', branding.app.icon.name);
    }

    // Update page title
    document.title = branding.app.name;

    // Update PWA display name in browsers
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        // Update service worker with new branding
        registration.update();
      });
    }

  }, [branding]);

  return { branding };
}

function updateMetaTag(name: string, content: string) {
  let metaTag = document.querySelector(`meta[name="${name}"]`);
  if (!metaTag) {
    metaTag = document.createElement('meta');
    metaTag.setAttribute('name', name);
    document.head.appendChild(metaTag);
  }
  metaTag.setAttribute('content', content);
}