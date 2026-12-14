import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';

interface QuantityStepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  max = Infinity,
}: QuantityStepperProps) {
  const { colors } = useTheme();
  const canDec = value > min;
  const canInc = value < max;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onDecrement}
        disabled={!canDec}
        style={[
          styles.btn,
          { backgroundColor: colors.surface, borderColor: colors.border },
          !canDec && styles.disabled,
        ]}
      >
        <Text style={[styles.symbol, { color: colors.text }]}>-</Text>
      </Pressable>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      <Pressable
        onPress={onIncrement}
        disabled={!canInc}
        style={[
          styles.btn,
          { backgroundColor: colors.primary, borderColor: colors.primary },
          !canInc && styles.disabled,
        ]}
      >
        <Text style={[styles.symbol, { color: colors.onPrimary }]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  btn: {
    width: 32,
    height: 32,
    borderRadius: radius.button,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.35 },
  symbol: { fontFamily: fonts.bold, fontSize: 16 },
  value: { fontFamily: fonts.bold, fontSize: 15, minWidth: 20, textAlign: 'center' },
});
