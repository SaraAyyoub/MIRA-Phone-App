import type { Session, User } from '@supabase/supabase-js';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AppState, Platform } from 'react-native';

import { supabase } from '@/lib/supabase';
import type { AppDestination, OnboardingStatus } from '@/types/mira';

import { fetchOnboardingStatus, resolveDestination } from './onboarding';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  initializing: boolean;
  onboardingStatus: OnboardingStatus | null;
  statusLoading: boolean;
  statusError: boolean;
  destination: AppDestination;
  refreshOnboardingStatus: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [onboardingStatus, setOnboardingStatus] = useState<OnboardingStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState(false);

  const requestId = useRef(0);
  const userId = session?.user.id ?? null;

  useEffect(() => {
    let active = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) setSession(data.session);
      })
      .catch(() => {
        if (active) setSession(null);
      })
      .finally(() => {
        if (active) setInitializing(false);
      });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (AppState.currentState === 'active') supabase.auth.startAutoRefresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') supabase.auth.startAutoRefresh();
      else supabase.auth.stopAutoRefresh();
    });
    return () => {
      subscription.remove();
      supabase.auth.stopAutoRefresh();
    };
  }, []);

  const loadStatus = useCallback(async () => {
    const id = ++requestId.current;
    setStatusLoading(true);
    try {
      const status = await fetchOnboardingStatus();
      if (id !== requestId.current) return;
      setOnboardingStatus(status);
      setStatusError(false);
    } catch {
      if (id !== requestId.current) return;
      setStatusError(true);
    } finally {
      if (id === requestId.current) setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) {
      requestId.current++;
      setOnboardingStatus(null);
      setStatusError(false);
      setStatusLoading(false);
      return;
    }
    void loadStatus();
  }, [userId, loadStatus]);

  const signOut = useCallback(async () => {
    requestId.current++;
    try {
      await supabase.auth.signOut();
    } finally {
      setSession(null);
      setOnboardingStatus(null);
      setStatusError(false);
      setStatusLoading(false);
    }
  }, []);

  const destination = resolveDestination({
    initializing,
    session,
    status: onboardingStatus,
    statusLoading,
    statusError,
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      initializing,
      onboardingStatus,
      statusLoading,
      statusError,
      destination,
      refreshOnboardingStatus: loadStatus,
      signOut,
    }),
    [session, initializing, onboardingStatus, statusLoading, statusError, destination, loadStatus, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
