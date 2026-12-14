import * as NativeSplash from 'expo-splash-screen';
import { useState, useEffect } from 'react';
import { SplashScreen } from '@/screens/SplashScreen';
import { useFonts, Inter_500Medium, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '@/features/auth/AuthContext';
import { LanguageProvider } from '@/features/language/LanguageContext';
import { SaleProvider } from '@/features/sale/SaleContext';
import { ThemeProvider } from '@/features/theme/ThemeContext';
import { useTheme } from '@/hooks/use-theme';


function NavigationLayout(){
  const {isSignedIn} = useAuth();
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product" />
        <Stack.Screen name="result" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/register" />
        <Stack.Screen name="authenticate"/>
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
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <SaleProvider>
            <NavigationLayout />
            {!splashDone && <SplashScreen ready onFinish={() => setSplashDone(true)} />}
          </SaleProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}