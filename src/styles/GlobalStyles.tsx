import { StyleSheet } from 'react-native';
import { AppColors } from '../theme/theme';

export const makeGlobalStyles = (c: AppColors) =>
  StyleSheet.create({
    // screens
    container: {
      flex: 1,
      backgroundColor: c.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    screen: {
      flex: 1,
      backgroundColor: c.background,
      paddingHorizontal: 24,
    },

    // text
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: c.text,
    },
    text: {
      fontSize: 16,
      color: c.text,
    },
    textMuted: {
      fontSize: 14,
      color: c.textMuted,
    },
    errorText: {
      fontSize: 14,
      color: c.danger,
    },

    sectionTitle: {
      fontSize: 18,
      fontWeight: '800',
      color: c.text,
    },
    caption: {
      fontSize: 12,
      color: c.textMuted,
    },

    // yellow button
    button: {
      height: 56,
      borderRadius: 999,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      fontSize: 16,
      fontWeight: '700',
      color: c.onPrimary,
    },

    //danger button (logout, delete)
    buttonDanger: {
      height: 56,
      borderRadius: 999,
      backgroundColor: c.danger,
      alignItems: 'center',
      justifyContent: 'center',
    },

    // pill input
    input: {
      height: 56,
      borderRadius: 999,
      paddingHorizontal: 20,
      backgroundColor: c.surface,
      color: c.text,
      borderWidth: 1.5,
      borderColor: 'transparent',
    },
    inputFocused: { borderColor: c.primary },
    inputError: { borderColor: c.danger },

    // card
    card: {
      backgroundColor: c.surface,
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: c.border,
    },

    //layouts
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    divider: {
      height: 1,
      backgroundColor: c.border,
    },

  });