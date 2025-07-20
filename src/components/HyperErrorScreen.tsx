/**
 * @version v1.0.0
 * HYPER Error Screen Component
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Download, Smartphone, AlertCircle } from 'lucide-react';
import { Button } from './Button';
import { useBranding } from '../hooks/useBranding';
import { BrandedIcon } from './BrandedIcon';

interface HyperErrorScreenProps {
  error: string;
}

export function HyperErrorScreen({ error }: HyperErrorScreenProps) {
  const { config: branding } = useBranding();

  const getErrorMessage = () => {
    if (error.includes('No session ID provided')) {
      return {
        title: 'Access Required',
        message: 'This app requires access through HYPER. Please use the HYPER app to access this application.',
        icon: <Smartphone className="w-12 h-12 text-blue-400" />
      };
    }
    
    if (error.includes('SESSION_INVALID') || error.includes('Session Invalid')) {
      return {
        title: 'Session Expired',
        message: 'Your session has expired. Please access the app through a new HYPER link.',
        icon: <AlertCircle className="w-12 h-12 text-yellow-400" />
      };
    }
    
    if (error.includes('SUBSCRIPTION_NOT_FOUND') || error.includes('Subscription not found')) {
      return {
        title: 'Subscription Required',
        message: 'No active subscription found. Please activate a plan in the HYPER app.',
        icon: <AlertCircle className="w-12 h-12 text-orange-400" />
      };
    }
    
    return {
      title: 'Connection Error',
      message: 'There was an issue connecting to HYPER. Please try again or download the latest version.',
      icon: <AlertCircle className="w-12 h-12 text-red-400" />
    };
  };

  const errorInfo = getErrorMessage();

  const handleAppStoreClick = () => {
    window.open('https://apps.apple.com/in/app/hyper-ai-for-everyone/id6497230123', '_blank');
  };

  const handleGooglePlayClick = () => {
    window.open('https://play.google.com/store/apps/details?id=ai.sanjuniper.hyper', '_blank');
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Mobile Layout */}
      <div className="lg:hidden w-full relative z-20">
        {/* Mobile Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://qsiwkqsdtbfftmxbnhie.supabase.co/storage/v1/object/public/public/33f41903-25e6-4849-8fa2-87a52b97c68e.mp4" type="video/mp4" />
        </video>
        
        {/* Mobile Dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
          <div className="relative z-20 max-w-md w-full">
            {/* HYPER Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center mb-8"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                <img 
                  src="/hyper_assets/icon-light.png" 
                  alt="HYPER" 
                  className="w-16 h-16 object-contain"
                />
              </div>
            </motion.div>

            {/* Error Message */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mb-8"
            >
              <h1 className="text-2xl font-bold text-white mb-3">{errorInfo.title}</h1>
              <p className="text-white/80 text-base leading-relaxed">{errorInfo.message}</p>
            </motion.div>

            {/* Download Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-4"
            >
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold text-white mb-2">Download HYPER</h2>
                <p className="text-white/70 text-sm">Get the HYPER app to access this application</p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleAppStoreClick}
                  className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 py-4 text-base font-medium rounded-xl backdrop-blur-md"
                >
                  <Download className="mr-3 w-5 h-5" />
                  Download for iOS
                </Button>
                
                <Button
                  onClick={handleGooglePlayClick}
                  className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 py-4 text-base font-medium rounded-xl backdrop-blur-md"
                >
                  <Download className="mr-3 w-5 h-5" />
                  Download for Android
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex w-full relative z-20">
        {/* Desktop Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://qsiwkqsdtbfftmxbnhie.supabase.co/storage/v1/object/public/public/688f0dae-0ac4-4a0a-bdef-b02f054a4a52.mp4" type="video/mp4" />
        </video>
        
        {/* Desktop Dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        
        {/* Left Column */}
        <div className="w-1/2 min-h-screen flex flex-col items-center justify-center px-6">
          <div className="relative z-20 flex flex-col items-center">
            {/* App Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <div className="w-32 h-32 rounded-3xl flex items-center justify-center shadow-2xl">
                {branding?.app.icon && <BrandedIcon config={branding.app.icon} size={128} />}
              </div>
            </motion.div>

            {/* App Title */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold text-white mb-4">{branding?.app.name || 'App'}</h1>
              <p className="text-white/80 text-xl">{branding?.app.subtitle || 'Your Personalized Experience'}</p>
            </motion.div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-1/2 min-h-screen flex flex-col items-center justify-center px-12 relative z-10">
          <div className="relative z-20 max-w-lg w-full text-center">
            {/* Error Icon */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center mb-8"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl mb-4">
                <img 
                  src="/hyper_assets/icon-light.png" 
                  alt="HYPER" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <img 
                src="/hyper_assets/dark.png" 
                alt="HYPER" 
                className="w-48 h-auto object-contain mb-2"
              />
              <p className="text-white/80 text-lg">AI & Robotics App Store</p>
            </motion.div>

            {/* Error Message */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">{errorInfo.title}</h2>
              <p className="text-white/80 text-lg leading-relaxed">{errorInfo.message}</p>
            </motion.div>

            {/* Download Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="space-y-6"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-3">Download HYPER</h3>
                <p className="text-white/70 text-base">Get the HYPER app to access this application</p>
              </div>

              <div className="space-y-4">
                            <Button
                  onClick={() => window.open('https://hyper.sanjuniper.ai', '_blank')}
                  className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 py-6 text-lg font-medium rounded-xl backdrop-blur-md shadow-lg hover:shadow-xl transition-all"
                >
                  <Download className="mr-3 w-6 h-6" />
                  Get it for PC / MAC
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}