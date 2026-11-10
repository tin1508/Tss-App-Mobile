import { StyleSheet } from 'react-native';
import { AppColors, fonts } from '@/theme/theme';

export const LOGO = 150; //must equal with "imageWidth" in app.json

export const splashStyles = (c: AppColors) => 
  StyleSheet.create({
  root: { backgroundColor: c.background, zIndex: 100 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoGroup: { position: 'absolute', width: LOGO, height: LOGO },
  below: {
    position: 'absolute',
    top: '50%',
    marginTop: LOGO / 2 + 16,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  slogan: { fontFamily: fonts.medium, fontSize: 17, color: c.textMuted },
});