import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect, Stack, router } from 'expo-router';
import { AppButton } from '@/components/AppButton';
import { SALE_MODE_OPTIONS } from '@/constants/categories';
import { useSale } from '@/features/sale/SaleContext';
import { StatusTimeline } from '@/features/sale/components/StatusTimeline';
import { useSlipStatus } from '@/features/sale/hooks/useSlipStatus';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';
import { formatMoney } from '@/utils/formatMoney';

export default function ResultScreen() {
  const { colors } = useTheme();
  const { submittedSlip } = useSale();

  // Rules of Hooks: gọi hook trước return sớm.
  const status = useSlipStatus(submittedSlip !== null, submittedSlip?.code);

  // TC14: Chặn truy cập /result khi chưa có phiếu hợp lệ.
  if (submittedSlip === null) {
    return <Redirect href="/(tabs)/products" />;
  }

  const modeLabel = SALE_MODE_OPTIONS.find(
    (option) => option.value === submittedSlip.mode
  )?.label;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Kết quả phiếu',
          headerShown: true,
          headerBackVisible: false,
        }}
      />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.code, { color: colors.text }]}>
            Mã phiếu: {submittedSlip.code}
          </Text>
          <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
            {modeLabel} · {submittedSlip.days} ngày · {submittedSlip.summary.units} sp
          </Text>
          {submittedSlip.detail ? (
            <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
              Giao tới: {submittedSlip.detail}
            </Text>
          ) : null}
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.section, { color: colors.text }]}>
            Trạng thái xử lý
          </Text>
          <StatusTimeline current={status} />
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.section, { color: colors.text }]}>Tóm tắt</Text>
          {submittedSlip.items.map(({ product, quantity }) => (
            <View key={product.id} style={styles.rowBetween}>
              <Text style={{ color: colors.text, flexShrink: 1 }}>
                {product.name} × {quantity}
              </Text>
              <Text style={{ color: colors.text, fontFamily: fonts.medium }}>
                {formatMoney(product.price * quantity)}
              </Text>
            </View>
          ))}
          <View style={styles.rowBetween}>
            <Text style={{ color: colors.textMuted }}>Phụ phí</Text>
            <Text style={{ color: colors.text, fontFamily: fonts.medium }}>
              {formatMoney(submittedSlip.summary.fee)}
            </Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={[styles.total, { color: colors.text }]}>Tổng cộng</Text>
            <Text style={[styles.total, { color: colors.text }]}>
              {formatMoney(submittedSlip.summary.total)}
            </Text>
          </View>
        </View>

        <AppButton
          title="Về danh sách sản phẩm"
          onPress={() => router.replace('/(tabs)/products')}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md },
  card: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.sm,
  },
  code: { fontFamily: fonts.extrabold, fontSize: 18 },
  section: { fontFamily: fonts.bold, fontSize: 15 },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  total: { fontFamily: fonts.extrabold, fontSize: 17 },
});
