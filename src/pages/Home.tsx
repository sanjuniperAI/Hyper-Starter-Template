/**
 * @version v1.0.0
 * Home Page Component
 */
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, CheckCircle } from 'lucide-react';
import { useSession } from '../hooks/useSession';
import { useBranding } from '../hooks/useBranding';
import { usePWA } from '../hooks/usePWA';
import { usePWAManifest } from '../hooks/usePWAManifest';
import { BrandedBackground } from '../components/BrandedBackground';
import { BrandedIcon } from '../components/BrandedIcon';
import { Button } from '../components/Button';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { HyperErrorScreen } from '../components/HyperErrorScreen';
import { LegalModal } from '../components/LegalModal';

// Helper function to calculate days until expiry
function getDaysUntilExpiry(expireDate: string): number {
  const expiryDate = new Date(expireDate);
  const currentDate = new Date();
  const timeDiff = expiryDate.getTime() - currentDate.getTime();
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
  return daysDiff > 0 ? daysDiff : 0;
}

export function Home() {
  const { session, isLoading, error } = useSession();
  const { config: branding, isLoading: brandingLoading } = useBranding();
  const { isInstalled: isPWAInstalled, isInstallable, isIOS, install: installPWA } = usePWA();
  const [activeModal, setActiveModal] = React.useState<string | null>(null);
  
  // Apply branding to PWA manifest and meta tags
  usePWAManifest();

  // Check if we're in dev mode
  const isDevMode = new URLSearchParams(window.location.search).get('dev') === 'true';

  if (isLoading || brandingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <HyperErrorScreen error={error} />;
  }

  const appName = branding?.app?.name || 'Workout App';
  const appSubtitle = branding?.app?.subtitle || 'Your Personalized Experience';
  const appIcon = branding?.app?.icon;

  const openModal = (modalType: string) => {
    setActiveModal(modalType);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen flex">
      {/* Mobile Layout */}
      <div className="lg:hidden w-full relative">
        <BrandedBackground
          config={branding?.backgrounds?.mobile || { type: 'color', value: '#1e40af' }}
          className="min-h-screen flex flex-col items-center justify-center px-6"
        >
          {/* App Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 mb-8"
          >
            {appIcon && <BrandedIcon config={appIcon} size={80} />}
          </motion.div>

          {/* App Title */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold text-white mb-2">{appName}</h1>
            <p className="text-white/80 text-lg">{appSubtitle}</p>
          </motion.div>

          {/* User Welcome Card */}
          {session && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 w-full max-w-sm mb-6 relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              
              <p className="text-white text-lg mb-2">Welcome back, {session.hy_name}</p>
              <p className="text-white/70 text-sm">Connected with {session.hy_plan_dev_name}</p>
              <p className="text-white/60 text-xs mt-2">
                Your subscription will expire in {getDaysUntilExpiry(session.hy_sub_expire_date)} days
              </p>
            </motion.div>
          )}

          {/* Continue Button or Install Prompt */}
          {isPWAInstalled || isDevMode || isIOS ? (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="w-full max-w-sm"
            >
              <Button className="w-full py-4 text-lg font-semibold rounded-xl">
                Continue
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="w-full max-w-sm"
            >
              {isInstallable ? (
                <Button 
                  onClick={installPWA}
                  className="w-full py-4 text-lg font-semibold rounded-xl"
                >
                  Install {appName}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ) : (
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
                  <p className="text-white text-sm">
                    Please install {appName} to continue
                  </p>
                  <p className="text-white/70 text-xs mt-1">
                    Use your browser's install option or menu
                  </p>
                  <Button 
                    className="w-full mt-4 py-3 text-base font-medium rounded-xl bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30"
                  >
                    Continue in Browser
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              )}
            </motion.div>
          )}

          {/* iOS PWA Installation Suggestion */}
          {isIOS && !isPWAInstalled && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="w-full max-w-sm mt-4"
            >
             <div className="space-y-3">
               <Button 
                 onClick={() => openModal('ios-install')}
                 variant="outline"
                 className="w-full py-3 text-sm font-medium rounded-xl bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20"
               >
                 📱 Add to Home Screen (iOS)
               </Button>
               <Button 
                 className="w-full py-3 text-sm font-medium rounded-xl bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30"
               >
                 Continue in Browser
                 <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
             </div>
           </motion.div>
         )}

          {/* Status Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex items-center mt-6 text-white/60 text-sm"
          >
            <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
            Connected to HYPER
          </motion.div>

          {/* Mobile Footer Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex flex-wrap justify-center gap-4 mt-8 text-white/60 text-xs"
          >
            <button
              onClick={() => openModal('terms')}
              className="hover:text-white/80 transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => openModal('privacy')}
              className="hover:text-white/80 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => openModal('ai-ethics')}
              className="hover:text-white/80 transition-colors"
            >
              AI Code of Conduct
            </button>
          </motion.div>
        </BrandedBackground>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex w-full">
        {/* Left Column */}
        <div className="w-1/2 relative ">
          <BrandedBackground
            config={branding?.backgrounds?.desktop?.left || { type: 'color', value: '#1e40af' }}
            className="min-h-screen flex flex-col items-center justify-center px-12"
          >
            {/* App Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center w-24 h-24 mb-8"
            >
              {appIcon && <BrandedIcon config={appIcon} size={96} />}
            </motion.div>

            {/* App Title */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <h1 className="text-6xl font-bold text-white mb-4">{appName}</h1>
              <p className="text-white/80 text-xl">{appSubtitle}</p>
            </motion.div>
          </BrandedBackground>
        </div>

        {/* Right Column */}
        <div className="w-1/2 relative">
          <BrandedBackground
            config={branding?.backgrounds?.desktop?.right || { type: 'color', value: '#1e40af' }}
            className="min-h-screen flex flex-col items-center justify-center px-12"
          >
            {/* User Welcome Card */}
            {session && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md mb-8 relative overflow-hidden"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                
                <p className="text-white text-2xl font-semibold mb-2">Welcome back, {session.hy_name}</p>
                <p className="text-white/70 text-lg">Connected with {session.hy_plan_dev_name}</p>
                <p className="text-white/60 text-base mt-3">
                  Your subscription will expire in {getDaysUntilExpiry(session.hy_sub_expire_date)} days
                </p>
              </motion.div>
            )}

            {/* Continue Button or Install Prompt */}
            {isPWAInstalled || isDevMode || isIOS ? (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="w-full max-w-md mb-8"
              >
                <Button className="w-full py-6 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Continue
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="w-full max-w-md mb-8"
              >
                {isInstallable ? (
                  <Button 
                    onClick={installPWA}
                    className="w-full py-6 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Install {appName}
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                ) : (
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center">
                    <p className="text-white text-lg font-medium">
                      Please install {appName} to continue
                    </p>
                    <p className="text-white/70 text-sm mt-2">
                      Use your browser's install option or menu
                    </p>
                    <Button 
                      className="w-full mt-4 py-4 text-lg font-medium rounded-xl bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30"
                    >
                      Continue in Browser
                      <ArrowRight className="ml-3 w-6 h-6" />
                    </Button>
                  </div>
                )}
              </motion.div>
            )}

            {/* iOS PWA Installation Suggestion for Desktop */}
            {isIOS && !isPWAInstalled && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="w-full max-w-md mb-6"
              >
                <Button 
                  onClick={() => openModal('ios-install')}
                  variant="outline"
                  className="w-full py-4 text-base font-medium rounded-xl bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20"
                >
                  📱 Add to Home Screen (iOS)
                </Button>
              </motion.div>
            )}

            {/* Status Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center text-white/60 text-base"
            >
              <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
              Connected to HYPER
            </motion.div>

            {/* Desktop Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="flex flex-wrap justify-center gap-4 text-white/60 text-sm"
            >
              <button
                onClick={() => openModal('terms')}
                className="hover:text-white/80 transition-colors"
              >
                Terms of Service
              </button>
              <button
                onClick={() => openModal('privacy')}
                className="hover:text-white/80 transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => openModal('ai-ethics')}
                className="hover:text-white/80 transition-colors"
              >
                AI Code of Conduct & Ethics
              </button>
            </motion.div>
          </BrandedBackground>
        </div>
      </div>

      {/* Legal Modals */}
      <LegalModal
        isOpen={activeModal === 'terms'}
        onClose={closeModal}
        title="Terms of Service"
        markdownFile="/legal/terms-of-service.md"
      />
      <LegalModal
        isOpen={activeModal === 'privacy'}
        onClose={closeModal}
        title="Privacy Policy"
        markdownFile="/legal/privacy-policy.md"
      />
      <LegalModal
        isOpen={activeModal === 'ai-ethics'}
        onClose={closeModal}
        title="AI Code of Conduct & Ethics"
        markdownFile="/legal/ai-code-of-conduct.md"
      />
      <LegalModal
        isOpen={activeModal === 'ios-install'}
        onClose={closeModal}
        title="Add to Home Screen (iOS)"
        markdownFile="/legal/ios-install-guide.md"
      />
    </div>
  );
}