import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AuthProvider, useAuth } from '@/auth/AuthProvider';
import { SplashGateProvider, useSplashGate } from '@/components/branding/SplashGate';
import { hideNativeSplash, keepNativeSplash } from '@/lib/splash';

keepNativeSplash();

function GuardedStack() {
  const { destination: authDestination } = useAuth();
  const { minimumElapsed } = useSplashGate();
  const destination = minimumElapsed ? authDestination : 'loading';
  const is = (value: typeof destination) => destination === value;

  useEffect(() => {
    if (destination !== 'loading') hideNativeSplash();
  }, [destination]);

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Protected guard={is('loading')}>
        <Stack.Screen name="index" />
      </Stack.Protected>

      <Stack.Protected guard={is('login')}>
        <Stack.Screen name="(auth)/login" />
      </Stack.Protected>
      <Stack.Protected guard={is('verify-email')}>
        <Stack.Screen name="(auth)/verify-email" />
      </Stack.Protected>
      <Stack.Protected guard={is('expired-credential')}>
        <Stack.Screen name="(auth)/expired-credential" />
      </Stack.Protected>
      <Stack.Protected guard={is('change-password')}>
        <Stack.Screen name="(auth)/change-password" />
      </Stack.Protected>
      <Stack.Protected guard={is('complete-profile')}>
        <Stack.Screen name="(auth)/complete-profile" />
      </Stack.Protected>

      <Stack.Protected guard={is('patient')}>
        <Stack.Screen name="patient" />
      </Stack.Protected>
      <Stack.Protected guard={is('therapist')}>
        <Stack.Screen name="therapist" />
      </Stack.Protected>

      <Stack.Protected guard={is('unsupported-role')}>
        <Stack.Screen name="account-unavailable" />
      </Stack.Protected>
      <Stack.Protected guard={is('status-error')}>
        <Stack.Screen name="status-error" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <SplashGateProvider>
        <StatusBar style="dark" />
        <GuardedStack />
      </SplashGateProvider>
    </AuthProvider>
  );
}
