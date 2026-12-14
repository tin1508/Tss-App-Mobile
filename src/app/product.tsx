import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { AppButton } from '@/components/AppButton';
import { EmptyState } from '@/components/EmptyState';
import { PRODUCTS } from '@/features/catalog/data/products';
import { useSale } from '@/features/sale/SaleContext';
import { canAddProduct } from '@/features/sale/utils/slipRules';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';
import { formatMoney } from '@/utils/formatMoney';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { colors } = useTheme();
  const { items, priceOverrides, addItem, updatePrice } = useSale();

  const baseProduct = PRODUCTS.find((p) => p.id === id) ?? null;
  const effectivePrice = baseProduct
    ? priceOverrides[baseProduct.id] ?? baseProduct.price
    : 0;

  const [priceInput, setPriceInput] = useState(
    baseProduct ? String(effectivePrice) : ''
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!baseProduct) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <EmptyState title="Không tìm thấy sản phẩm" />
      </View>
    );
  }

  const product = { ...baseProduct, price: effectivePrice };
  const check = canAddProduct(items, product);

  const handleAdd = () => {
    const reason = addItem(product);
    setFeedback(reason ?? 'Đã thêm 1 sản phẩm vào phiếu.');
  };

  const handleUpdatePrice = () => {
    const parsed = Number(priceInput);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setFeedback('Giá mới phải là số lớn hơn 0.');
      return;
    }
    updatePrice(product.id, parsed);
    setFeedback('Đã cập nhật giá sản phẩm.');
  };

  return (
    <>
      <Stack.Screen options={{ title: product.name, headerShown: true }} />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.content}
      >
        <Image source={product.image} style={styles.image} resizeMode="cover" />
        <Text style={[styles.title, { color: colors.text }]}>{product.name}</Text>
        <Text style={[styles.price, { color: colors.text }]}>
          {formatMoney(product.price)} • {product.unit}
        </Text>
        <Text
          style={[
            styles.stock,
            { color: product.stock <= 0 ? colors.danger : colors.textMuted },
          ]}
        >
          {product.stock <= 0 ? 'Hết hàng' : `Tồn kho: ${product.stock}`}
        </Text>
        <Text style={[styles.desc, { color: colors.text }]}>
          {product.description}
        </Text>

        {product.packaging && product.packaging.length > 0 && (
          <View
            style={[
              styles.box,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Quy cách đóng gói
            </Text>
            <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
              {product.packaging.join(' • ')}
            </Text>
          </View>
        )}

        {!check.allowed && check.reason && (
          <View
            style={[
              styles.alert,
              { backgroundColor: colors.surface, borderColor: colors.danger },
            ]}
          >
            <Text style={{ color: colors.danger, fontFamily: fonts.medium }}>
              {check.reason}
            </Text>
          </View>
        )}

        {feedback && (
          <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
            {feedback}
          </Text>
        )}

        <AppButton
          title="Thêm vào phiếu"
          onPress={handleAdd}
          disabled={!check.allowed}
        />

        <View
          style={[
            styles.box,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Điều chỉnh giá bán (TSS)
          </Text>
          <TextInput
            value={priceInput}
            onChangeText={setPriceInput}
            keyboardType="numeric"
            style={[
              styles.input,
              { color: colors.text, borderColor: colors.border },
            ]}
          />
          <AppButton
            title="Cập nhật giá"
            onPress={handleUpdatePrice}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.md, gap: spacing.md },
  image: { width: '100%', height: 220, borderRadius: radius.card },
  title: { fontFamily: fonts.extrabold, fontSize: 20 },
  price: { fontFamily: fonts.bold, fontSize: 18 },
  stock: { fontFamily: fonts.medium, fontSize: 14 },
  desc: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  alert: { borderWidth: 1, borderRadius: 12, padding: spacing.sm },
  box: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 15 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.sm,
    fontFamily: fonts.medium,
  },
});
