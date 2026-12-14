import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';

import { cancelSession } from '@/services/patientActions';
import type { CancelSessionResponse } from '@/types/actions';

export function useCancelSession(onCancelled: (result: CancelSessionResponse) => void) {
  const [cancelling, setCancelling] = useState(false);
  const inFlight = useRef(false);

  const perform = useCallback(
    async (sessionId: string) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setCancelling(true);
      try {
        const result = await cancelSession({ sessionId });
        if (!result.ok) {
          Alert.alert('Could not cancel', result.message);
          return;
        }
        onCancelled(result.data);
      } finally {
        inFlight.current = false;
        setCancelling(false);
      }
    },
    [onCancelled],
  );

  const confirmCancel = useCallback(
    (sessionId: string) => {
      Alert.alert(
        'Cancel this session?',
        'This session has not started yet. Cancelling closes it so you can prepare a new one. It will stay in your session history as Cancelled.',
        [
          { text: 'Keep Session', style: 'cancel' },
          { text: 'Cancel Session', style: 'destructive', onPress: () => void perform(sessionId) },
        ],
      );
    },
    [perform],
  );

  return { confirmCancel, cancelling };
}
