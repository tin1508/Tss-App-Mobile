import { StyleSheet, Text, View } from 'react-native';
import { STATUS_STEPS } from '@/constants/categories';
import { useTheme } from '@/hooks/use-theme';
import { fonts, spacing } from '@/theme/theme';
import type { SlipStatus } from '@/types/sale';

interface StatusTimelineProps {
  current: SlipStatus;
}

export function StatusTimeline({ current }: StatusTimelineProps) {
  const { colors } = useTheme();
  const currentIdx = STATUS_STEPS.findIndex((s) => s.key === current);

  return (
    <View style={styles.list}>
      {STATUS_STEPS.map((step, index) => {
        const reached = index <= currentIdx;
        const isCurrent = step.key === current;
        return (
          <View key={step.key} style={styles.row}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: reached ? colors.primary : colors.border,
                  borderColor: isCurrent ? colors.text : 'transparent',
                },
              ]}
            />
            <Text
              style={[
                styles.label,
                {
                  color: reached ? colors.text : colors.textMuted,
                  fontFamily: isCurrent ? fonts.bold : fonts.medium,
                },
              ]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 1 },
  label: { fontSize: 15 },
});
