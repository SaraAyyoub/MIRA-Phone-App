import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export const MIN_SPLASH_MS = 2_000;

interface SplashGateValue {
  minimumElapsed: boolean;
  startMinimumTimer: () => () => void;
}

const SplashGateContext = createContext<SplashGateValue | null>(null);

export function SplashGateProvider({ children }: { children: ReactNode }) {
  const [minimumElapsed, setMinimumElapsed] = useState(false);

  const startMinimumTimer = useCallback(() => {
    if (minimumElapsed) return () => undefined;
    const timer = setTimeout(() => setMinimumElapsed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, [minimumElapsed]);

  const value = useMemo(() => ({ minimumElapsed, startMinimumTimer }), [minimumElapsed, startMinimumTimer]);

  return <SplashGateContext.Provider value={value}>{children}</SplashGateContext.Provider>;
}

export function useSplashGate(): SplashGateValue {
  const value = useContext(SplashGateContext);
  if (!value) throw new Error('useSplashGate must be used inside SplashGateProvider');
  return value;
}
