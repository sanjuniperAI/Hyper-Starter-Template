/**
 * @version v1.0.0
 * Branded Background Component
 */
import React from 'react';
import { useBranding, BackgroundConfig } from '../hooks/useBranding';

interface BrandedBackgroundProps {
  config: BackgroundConfig;
  className?: string;
  children?: React.ReactNode;
}

export function BrandedBackground({ config, className = '', children }: BrandedBackgroundProps) {
  const getBackgroundStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {};
    
    if (config.type === 'color') {
      style.backgroundColor = config.value;
    } else if (config.type === 'gradient') {
      style.background = config.value;
    } else if (config.type === 'image') {
      style.backgroundImage = `url(${config.value})`;
      style.backgroundSize = 'cover';
      style.backgroundPosition = 'center';
      style.backgroundRepeat = 'no-repeat';
    } else if (config.type === 'video') {
      style.position = 'relative';
      style.overflow = 'hidden';
    }
    
    if (config.blur) {
      style.backdropFilter = `blur(${config.blur}px)`;
      style.WebkitBackdropFilter = `blur(${config.blur}px)`;
    }
    
    return style;
  };

  const getOverlayStyle = (): React.CSSProperties => {
    if (!config.overlay) return {};
    
    const overlayStyle: React.CSSProperties = {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1,
    };
    
    if (config.overlay.type === 'color') {
      overlayStyle.backgroundColor = config.overlay.value;
    } else if (config.overlay.type === 'gradient') {
      overlayStyle.background = config.overlay.value;
    }
    
    if (config.overlay.blur) {
      overlayStyle.backdropFilter = `blur(${config.overlay.blur}px)`;
      overlayStyle.WebkitBackdropFilter = `blur(${config.overlay.blur}px)`;
    }
    
    return overlayStyle;
  };

  return (
    <div 
      className={`relative ${className}`}
      style={getBackgroundStyle()}
    >
      {config.type === 'video' && (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={config.value} type="video/mp4" />
        </video>
      )}
      
      {config.overlay && (
        <div 
          className="absolute inset-0"
          style={getOverlayStyle()}
        />
      )}
      
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center">
        {children}
      </div>
      </div>
    </div>
  );
}

export default BrandedBackground;