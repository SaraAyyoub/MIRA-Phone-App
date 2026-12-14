import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';

export function useRefreshOnFocus(...refreshers: (() => Promise<void>)[]) {
  const latest = useRef(refreshers);
  useEffect(() => {
    latest.current = refreshers;
  });

  const focusedOnce = useRef(false);
  useFocusEffect(
    useCallback(() => {
      if (focusedOnce.current) {
        for (const refresh of latest.current) void refresh();
      }
      focusedOnce.current = true;
    }, []),
  );
}
