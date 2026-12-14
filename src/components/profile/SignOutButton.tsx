import { useState } from 'react';

import { useAuth } from '@/auth/AuthProvider';
import { PrimaryButton } from '@/components/PrimaryButton';
import { confirmAction } from '@/lib/confirm';

export function SignOutButton() {
  const { signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  function confirmSignOut() {
    confirmAction('Sign out?', 'Are you sure you want to sign out of MIRA?', 'Sign Out', async () => {
      setSigningOut(true);
      try {
        await signOut();
      } finally {
        setSigningOut(false);
      }
    });
  }

  return <PrimaryButton label="Sign Out" variant="danger" loading={signingOut} onPress={confirmSignOut} />;
}
