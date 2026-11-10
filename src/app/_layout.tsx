import * as NativeSplash from 'expo-splash-screen';
import { useState, useEffect } from 'react';
import { SplashScreen } from '@/screens/SplashScreen';
import { useFonts, Inter_500Medium, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '@/features/auth/AuthContext';


function NavigationLayout(){
  const {isSignedIn} = useAuth();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="/src/app/(auth)/login" />
        <Stack.Screen name="/src/app/(auth)/register" />
      </Stack.Protected>
    </Stack>
  );
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Inter_500Medium, Inter_700Bold, Inter_800ExtraBold });
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    if(fontsLoaded) NativeSplash.hideAsync();
  }, [fontsLoaded]);

  if(!fontsLoaded) return null;
  return (
    <AuthProvider>
      <NavigationLayout />
      {!splashDone && <SplashScreen ready onFinish={() => setSplashDone(true)} />}
    </AuthProvider>
  );
}