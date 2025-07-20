/**
 * @version v1.0.0
 * Session Error Modal Component
 */
import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from './Button';

interface SessionErrorModalProps {
  isOpen: boolean;
  error: string;
  onRetry?: () => void;
}

export function SessionErrorModal({ isOpen, error, onRetry }: SessionErrorModalProps) {
  if (!isOpen) return null;

  const isSessionMissing = error.includes('No session ID provided');
  const isSessionExpired = error.includes('SESSION_EXPIRED') || error.includes('session has expired');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-6 max-w-md w-full shadow-xl"
      >
        <div className="flex items-center space-x-3 mb-4">
          <AlertCircle className="text-red-500" size={24} />
          <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
            {isSessionMissing ? 'Access Required' : isSessionExpired ? 'Session Expired' : 'Session Error'}
          </h2>
        </div>
        
        <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
          {isSessionMissing 
            ? 'This app requires access through HYPER. Please use a valid HYPER link to access this application.'
            : isSessionExpired
            ? 'Your session has expired. Please access the app through a new HYPER link.'
            : error
          }
        </p>
        
        <div className="flex space-x-3">
          {isSessionMissing && (
            <Button
              onClick={() => window.open('https://hyper.co', '_blank')}
              className="flex-1"
            >
              <ExternalLink size={16} className="mr-2" />
              Get HYPER Access
            </Button>
          )}
          
          {onRetry && !isSessionMissing && !isSessionExpired && (
            <Button onClick={onRetry} variant="outline" className="flex-1">
              Retry
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}