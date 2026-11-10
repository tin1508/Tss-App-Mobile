import { StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import type { AppColors } from '@/theme/theme';

export const makeTabScreenOptions = (c: AppColors, isDark: boolean) => ({
  headerShown: false,
  tabBarActiveTintColor: c.primary,
  tabBarInactiveTintColor: c.textMuted,
  tabBarLabelStyle: { fontSize: 11, fontWeight: '600' as const },
  tabBarItemStyle: { paddingVertical: 0 },
  tabBarStyle: {
    position: 'absolute' as const,
    left: 24,
    right: 24,
    bottom: 24,
    height: 72,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 32,
    borderTopWidth: 0,
    backgroundColor: 'transparent',
    elevation: 0,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  tabBarBackground: () => (
    <BlurView
      intensity={60}
      tint={isDark ? 'dark' : 'light'}
      style={[StyleSheet.absoluteFill, { borderRadius: 32, overflow: 'hidden' }]}
    />
  ),
});