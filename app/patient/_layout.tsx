import { Stack } from 'expo-router';

import { colors } from '@/theme';

export const unstable_settings = { initialRouteName: '(tabs)' };

export default function PatientLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.background },
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="exercise/[assignmentId]" options={{ title: 'Exercise' }} />
      <Stack.Screen name="sessions/index" options={{ title: 'Session History' }} />
      <Stack.Screen name="sessions/[sessionId]" options={{ title: 'Session Details' }} />
      <Stack.Screen name="start-session" options={{ title: 'Your Session' }} />
      <Stack.Screen name="connect" options={{ title: 'Connect to MIRA' }} />
      <Stack.Screen name="link-robot" options={{ title: 'Connect MIRA' }} />
      <Stack.Screen name="edit-profile" options={{ title: 'My Information' }} />
      <Stack.Screen name="change-password" options={{ title: 'Change Password' }} />
      <Stack.Screen name="help" options={{ title: 'Help & Support' }} />
      <Stack.Screen name="about" options={{ title: 'About MIRA' }} />
      <Stack.Screen name="privacy" options={{ title: 'Privacy & Security' }} />
    </Stack>
  );
}
