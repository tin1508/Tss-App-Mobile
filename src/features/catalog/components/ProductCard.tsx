import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';
import type { Product } from '@/types/product';
import { formatMoney } from '@/utils/formatMoney';

interface ProductCardProps {
  product: Product;
  selectedCount: number;
  onPress: () => void;
}

export function ProductCard({ product, selectedCount, onPress }: ProductCardProps) {
  const { colors } = useTheme();
  const outOfStock = product.stock <= 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Image source={product.image} style={styles.image} resizeMode="cover" />
      {selectedCount > 0 && (
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Text style={[styles.badgeText, { color: colors.onPrimary }]}>
            {selectedCount}
          </Text>
        </View>
      )}
      <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={[styles.price, { color: colors.text }]}>
        {formatMoney(product.price)}
      </Text>
      <Text
        style={[
          styles.stock,
          { color: outOfStock ? colors.danger : colors.textMuted },
        ]}
      >
        {outOfStock ? 'Hết hàng' : `Còn ${product.stock}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    maxWidth: '49%',
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  pressed: { opacity: 0.85 },
  image: { width: '100%', height: 100, borderRadius: 12 },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: { fontFamily: fonts.bold, fontSize: 12 },
  name: { fontFamily: fonts.bold, fontSize: 14 },
  price: { fontFamily: fonts.extrabold, fontSize: 14 },
  stock: { fontFamily: fonts.medium, fontSize: 12 },
});
