export const lightColors = {
  primary: '#FFC107',      // yellow buttons
  onPrimary: '#1A1A1A',    // dark text on yellow
  background: '#FFFFFF',
  surface: '#F5F5F5',      // inputs, cards
  text: '#1A1A1A',
  textMuted: '#6B6B6B',
  border: '#E3E3E3',
  danger: '#C62828',
  gradient: ['#FFFFFF', '#FFF8E1'] as [string, string]
};

export const darkColors: typeof lightColors = {
  primary: '#FFC107',
  onPrimary: '#1A1A1A',
  background: '#121212',
  surface: '#1E1E1E',
  text: '#F5F5F5',
  textMuted: '#A0A0A0',
  border: '#2E2E2E',
  danger: '#EF5350',
  gradient: ['#121212', '#1E1E1E'] as [string, string],
};

export type AppColors = typeof lightColors;

export const fonts = {
  medium: 'Inter_500Medium', bold: 'Inter_700Bold', extrabold: 'Inter_800ExtraBold',
};

export const radius = { field: 999, button: 999, card: 20, sheet: 32 };
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };