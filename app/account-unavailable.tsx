import { MiraBrand } from '@/components/branding/MiraBrand';
import { ErrorState } from '@/components/ErrorState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useAuth } from '@/auth/AuthProvider';

export default function AccountUnavailableScreen() {
  const { signOut } = useAuth();

  return (
    <ScreenContainer centered>
      <MiraBrand variant="compact" />
      <ErrorState
        title="Account not available"
        message="This account cannot be used in the MIRA mobile app. Please contact your care team."
      >
        <PrimaryButton label="Sign out" onPress={signOut} />
      </ErrorState>
    </ScreenContainer>
  );
}
