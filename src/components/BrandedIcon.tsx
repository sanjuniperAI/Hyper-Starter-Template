/**
 * @version v1.0.0
 * Branded Icon Component
 */
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { BrandingConfig } from '../hooks/useBranding';

interface BrandedIconProps {
  config: BrandingConfig['app']['icon'];
  size?: number;
  className?: string;
}

export function BrandedIcon({ config, size = 24, className = '' }: BrandedIconProps) {
  if (config.type === 'lucide') {
    // Dynamically get the Lucide icon
    const IconComponent = (LucideIcons as any)[config.name];
    
    if (!IconComponent) {
      console.warn(`Lucide icon "${config.name}" not found. Using default Sparkles icon.`);
      return <LucideIcons.Sparkles size={size} className={className} />;
    }
    
    return <IconComponent size={size} className={className} />;
  }
  
  if (config.type === 'image') {
    return (
      <img 
        src={config.name} 
        alt="App Icon" 
        className={`${className} w-full h-full object-cover rounded-3xl`}
      />
    );
  }
  
  // Fallback
  return <LucideIcons.Sparkles size={size} className={className} />;
}