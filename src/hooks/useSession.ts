/**
 * @version v1.0.0
 * Session Management Hook
 */
import { useState, useEffect } from 'react';
import { validateHyperSession, getStoredSession, clearSession, type SessionData } from '../lib/hyper';

export interface UseSessionReturn {
  session: SessionData | null;
  isLoading: boolean;
  error: string | null;
  refreshSession: () => Promise<void>;
  clearUserSession: () => void;
}

export function useSession(): UseSessionReturn {
  const [session, setSession] = useState<SessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSession = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Always validate session (this handles stored sessions, dev mode, and URL checking)
      const validatedSession = await validateHyperSession();
      if (validatedSession) {
        setSession(validatedSession);
      } else {
        setError('No valid session found. Please access this app through a valid Hyper Connect link.');
      }
    } catch (err) {
      console.error('Session validation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to validate session');
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshSession = async () => {
    await loadSession();
  };

  const clearUserSession = () => {
    clearSession();
    setSession(null);
    setError(null);
  };

  useEffect(() => {
    loadSession();
  }, []);

  return {
    session,
    isLoading,
    error,
    refreshSession,
    clearUserSession
  };
}