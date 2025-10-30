import { Stack } from 'expo-router';
import { UserPreferencesProvider } from '@/hooks/useUserPreferences';
import { JSX } from 'react';

export default function RootLayout(): JSX.Element {
  return (
    <UserPreferencesProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="user-settings" options={{ presentation: 'modal' }} />
      </Stack>
    </UserPreferencesProvider>
  );
}