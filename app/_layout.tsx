import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/providers/AuthProvider';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { session, loading, isAdmin } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inAdminGroup = segments[0] === '(admin)';

    if (!session && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/(auth)/login');
    } else if (session) {
      if (inAuthGroup) {
        // Redirect away from login if authenticated
        if (isAdmin) {
          router.replace('/(admin)/dashboard');
        } else {
          router.replace('/(tabs)');
        }
      } else if (isAdmin && !inAdminGroup) {
        // If admin is in user tabs, maybe allowed? But let's verify requirements.
        // Plan said: "Admin -> Web Dashboard (admin group), User -> Mobile Home (tabs)"
        // Ideally admin can access tabs too? But let's prioritize dashboard for now.
        // Or user might try to access admin.
      } else if (!isAdmin && inAdminGroup) {
        // User trying to access admin
        router.replace('/(tabs)');
      }
    }
  }, [session, loading, segments, isAdmin]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(admin)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
