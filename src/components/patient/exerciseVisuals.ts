import type { IconName } from '@/components/ui/IconCircle';
import type { BadgeTone } from '@/components/ui/Badge';
import type { RehabSessionStatus, SessionExerciseStatus } from '@/types/patient';

const EXERCISE_ICONS: Record<string, IconName> = {
  E1: 'hand-right-outline',
  E2: 'swap-horizontal-outline',
  E3: 'sync-outline',
  E4: 'refresh-circle-outline',
  E5: 'body-outline',
};

export function exerciseIcon(code: string | null | undefined): IconName {
  return (code && EXERCISE_ICONS[code]) || 'fitness-outline';
}

export const SESSION_STATUS_TONES: Record<RehabSessionStatus, BadgeTone> = {
  pending: 'neutral',
  active: 'primary',
  completed: 'success',
  cancelled: 'neutral',
};

export const SESSION_EXERCISE_STATUS_TONES: Record<SessionExerciseStatus, BadgeTone> = {
  pending: 'neutral',
  active: 'primary',
  completed: 'success',
  skipped: 'neutral',
};
