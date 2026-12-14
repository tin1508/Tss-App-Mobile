import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { useLanguage } from '@/features/language/LanguageContext';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';

export default function ScanScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={[styles.iconBox, { backgroundColor: colors.primary }]}>
          <MaterialCommunityIcons
            name="barcode-scan"
            size={48}
            color={colors.onPrimary}
          />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{t.scan.title}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          {t.scan.subtitle}
        </Text>
        <AppButton
          title={t.scan.goToCatalog}
          onPress={() => router.push('/(tabs)/products')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fonts.extrabold, fontSize: 18, textAlign: 'center' },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
