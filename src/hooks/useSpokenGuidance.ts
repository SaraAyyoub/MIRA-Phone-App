import { useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';

import {
  SPEECH_LANGUAGE,
  SPEECH_RATE,
  SpokenGuidanceController,
  type SpeechEngine,
  type SpeechState,
} from '@/lib/spokenInstructions';

export const expoSpeechEngine: SpeechEngine = {
  speak(text, { onEnd, onError }) {
    Speech.speak(text, {
      language: SPEECH_LANGUAGE,
      rate: SPEECH_RATE,
      useApplicationAudioSession: false,
      onDone: onEnd,
      onError: () => onError(),
    });
  },
  cancel() {
    void Speech.stop();
  },
};

export function useSpokenGuidance(segments: string[], engine: SpeechEngine = expoSpeechEngine) {
  const [state, setState] = useState<SpeechState>('idle');
  const [controller] = useState(() => new SpokenGuidanceController(engine, setState));

  useEffect(() => () => controller.stop(), [controller]);

  useFocusEffect(
    useCallback(() => () => controller.stop(), [controller]),
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next) => {
      if (next !== 'active') controller.stop();
    });
    return () => subscription.remove();
  }, [controller]);

  const listen = useCallback(() => controller.speak(segments), [controller, segments]);
  const stop = useCallback(() => controller.stop(), [controller]);

  return { speaking: state === 'speaking', hasContent: segments.length > 0, listen, repeat: listen, stop };
}
