import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import { startLinkedSession, startSession } from '@/services/patientActions';
import { tellRobotHowToStart, type StartChoice } from '@/services/startChoice';

export function useStartSession() {
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  const start = useCallback(async (choice: StartChoice | null = null) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setStarting(true);
    setError(null);
    try {
      const result = await (choice ? startLinkedSession() : startSession());
      if (!result.ok) {
        setError(result.message);
        return;
      }
      if (choice) tellRobotHowToStart(result.data.sessionId, choice);
      router.push({
        pathname: '/patient/start-session',
        params: { sessionId: result.data.sessionId, created: result.data.created ? '1' : '0' },
      });
    } finally {
      inFlight.current = false;
      setStarting(false);
    }
  }, []);

  return { start, starting, error };
}
