export type MiraRole = 'patient' | 'therapist' | 'kiosk';

export type OnboardingStatus =
  | { role: null }
  | {
      role: 'patient';
      email_verified: boolean;
      must_change_password: boolean;
      temporary_password_expired: boolean;
      profile_completed: boolean;
      fully_onboarded: boolean;
    }
  | { role: 'therapist' }
  | { role: 'kiosk' };

export type AppDestination =
  | 'loading'
  | 'login'
  | 'verify-email'
  | 'expired-credential'
  | 'change-password'
  | 'complete-profile'
  | 'patient'
  | 'therapist'
  | 'unsupported-role'
  | 'status-error';
