import { darkColors, lightColors } from '@/theme/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { type ThemeMode, useThemeContext } from '@/features/theme/ThemeContext';

export function useTheme() {
  const ctx = useThemeContext();
  const scheme = useColorScheme();

  if (ctx) {
    return ctx;
  }

  const isDark = scheme === 'dark';
  return {
    themeMode: 'system' as ThemeMode,
    colors: isDark ? darkColors : lightColors,
    isDark,
    setThemeMode: (_mode: ThemeMode) => {},
  };
}
