import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { type Href, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { EmptyState } from '@/components/EmptyState';
import { FilterChipGroup } from '@/components/FilterChipGroup';
import { QuantityStepper } from '@/components/QuantityStepper';
import { SALE_MODE_OPTIONS } from '@/constants/categories';
import { useSale } from '@/features/sale/SaleContext';
import {
  MAX_DAYS,
  MAX_PER_PRODUCT,
  MIN_DAYS,
} from '@/features/sale/utils/slipRules';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';
import { formatMoney } from '@/utils/formatMoney';

export default function OrdersScreen() {
  const { colors } = useTheme();
  const {
    items,
    days,
    mode,
    detail,
    summary,
    submitting,
    submitError,
    addItem,
    removeItemUnit,
    setDays,
    setMode,
    setDetail,
    submit,
  } = useSale();
  const [simulateSubmitError, setSimulateSubmitError] = useState(false);

  const handleSubmit = async () => {
    const ok = await submit(simulateSubmitError);
    if (ok) {
      router.push('/result' as Href);
    }
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <EmptyState
          title="Phiếu đang trống"
          message="Hãy chọn sản phẩm từ danh sách để lập phiếu."
          actionLabel="Chọn sản phẩm"
          onAction={() => router.push('/(tabs)/products')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.background }}
      edges={['top']}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {items.map(({ product, quantity }) => (
          <View
            key={product.id}
            style={[
              styles.itemRow,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.itemName, { color: colors.text }]}>
                {product.name}
              </Text>
              <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
                {formatMoney(product.price)}
              </Text>
            </View>
            <QuantityStepper
              value={quantity}
              min={0}
              max={Math.min(MAX_PER_PRODUCT, product.stock)}
              onIncrement={() => addItem(product)}
              onDecrement={() => removeItemUnit(product.id)}
            />
          </View>
        ))}

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.rowBetween}>
            <Text style={[styles.label, { color: colors.text }]}>
              Số ngày hẹn / gói (1–7)
            </Text>
            <QuantityStepper
              value={days}
              min={MIN_DAYS}
              max={MAX_DAYS}
              onIncrement={() => setDays(days + 1)}
              onDecrement={() => setDays(days - 1)}
            />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Hình thức</Text>
          <FilterChipGroup
            options={SALE_MODE_OPTIONS}
            selected={mode}
            onSelect={setMode}
          />

          {mode === 'delivery' && (
            <TextInput
              value={detail}
              onChangeText={setDetail}
              placeholder="Nhập địa chỉ/ghi chú giao hàng (>= 10 ký tự)"
              placeholderTextColor={colors.textMuted}
              multiline
              style={[
                styles.input,
                { color: colors.text, borderColor: colors.border },
              ]}
            />
          )}
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.rowBetween}>
            <Text style={{ color: colors.textMuted }}>
              Tạm tính ({summary.units} sp)
            </Text>
            <Text style={[styles.label, { color: colors.text }]}>
              {formatMoney(summary.subtotal)}
            </Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={{ color: colors.textMuted }}>Phụ phí đóng gói / giao</Text>
            <Text style={[styles.label, { color: colors.text }]}>
              {formatMoney(summary.fee)}
            </Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>
              Tổng cộng
            </Text>
            <Text style={[styles.totalLabel, { color: colors.text }]}>
              {formatMoney(summary.total)}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => setSimulateSubmitError((v) => !v)}
          style={styles.rowBetween}
        >
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>
            Giả lập lỗi gửi phiếu (FR-09)
          </Text>
          <Text
            style={{
              color: simulateSubmitError ? colors.danger : colors.textMuted,
              fontFamily: fonts.bold,
              fontSize: 13,
            }}
          >
            {simulateSubmitError ? 'BẬT' : 'TẮT'}
          </Text>
        </Pressable>

        {submitError && (
          <Text style={{ color: colors.danger, fontFamily: fonts.medium }}>
            {submitError}
          </Text>
        )}

        <AppButton
          title="Gửi phiếu"
          onPress={handleSubmit}
          loading={submitting}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.md, gap: spacing.md },
  itemRow: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemName: { fontFamily: fonts.bold, fontSize: 15 },
  card: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.sm,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { fontFamily: fonts.bold, fontSize: 14 },
  totalLabel: { fontFamily: fonts.extrabold, fontSize: 17 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.sm,
    minHeight: 72,
    textAlignVertical: 'top',
    fontFamily: fonts.medium,
  },
});
