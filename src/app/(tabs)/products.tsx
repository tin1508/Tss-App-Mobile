import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { type Href, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { EmptyState } from '@/components/EmptyState';
import { FilterChipGroup } from '@/components/FilterChipGroup';
import { SearchBar } from '@/components/SearchBar';
import { CATEGORY_OPTIONS } from '@/constants/categories';
import { ProductCard } from '@/features/catalog/components/ProductCard';
import { useProducts } from '@/features/catalog/hooks/useProducts';
import { useSale } from '@/features/sale/SaleContext';
import { getItemQuantity } from '@/features/sale/utils/slipRules';
import { useTheme } from '@/hooks/use-theme';
import { fonts, radius, spacing } from '@/theme/theme';
import type { ProductCategory } from '@/types/product';
import { formatMoney } from '@/utils/formatMoney';
import { normalizeText } from '@/utils/normalizeText';

export default function ProductsScreen() {
  const { colors } = useTheme();
  const { state, reload } = useProducts(false);
  const { items, summary, priceOverrides } = useSale();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filtered = useMemo(() => {
    if (state.status !== 'success') return [];
    const q = normalizeText(query);
    return state.products
      .map((p) =>
        priceOverrides[p.id] !== undefined
          ? { ...p, price: priceOverrides[p.id] }
          : p
      )
      .filter((p) => {
        if (category !== 'all' && p.category !== category) return false;
        if (onlyInStock && p.stock <= 0) return false;
        if (q && !normalizeText(p.name).includes(q)) return false;
        return true;
      });
  }, [state, query, category, onlyInStock, priceOverrides]);

  if (state.status === 'loading') {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.textMuted, fontFamily: fonts.medium }}>
          Đang tải danh sách sản phẩm...
        </Text>
      </SafeAreaView>
    );
  }

  if (state.status === 'error') {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <EmptyState
          title="Không tải được dữ liệu"
          message={state.message}
          actionLabel="Thử lại"
          onAction={() => reload(false)}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.controls}>
        <SearchBar value={query} onChangeText={setQuery} />
        <FilterChipGroup
          options={CATEGORY_OPTIONS}
          selected={category}
          onSelect={setCategory}
        />
        <View style={styles.rowBetween}>
          <Pressable
            onPress={() => setOnlyInStock((v) => !v)}
            style={[
              styles.stockChip,
              {
                backgroundColor: onlyInStock ? colors.primary : colors.surface,
                borderColor: onlyInStock ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={{
                color: onlyInStock ? colors.onPrimary : colors.text,
                fontFamily: fonts.medium,
                fontSize: 13,
              }}
            >
              Còn hàng
            </Text>
          </Pressable>

          <Pressable onPress={() => reload(true)} hitSlop={8}>
            <Text style={{ color: colors.danger, fontFamily: fonts.medium, fontSize: 12 }}>
              Giả lập lỗi (TC02)
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            selectedCount={getItemQuantity(items, item.id)}
            onPress={() =>
              router.push(`/product?id=${item.id}` as Href)
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Không có sản phẩm phù hợp"
            message="Hãy thử đổi từ khóa hoặc bỏ bộ lọc."
          />
        }
      />

      {summary.units > 0 && (
        <View
          style={[
            styles.bottomBar,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View>
            <Text style={[styles.barCount, { color: colors.text }]}>
              Đã chọn: {summary.units} sản phẩm
            </Text>
            <Text style={[styles.barTotal, { color: colors.textMuted }]}>
              Tạm tính: {formatMoney(summary.subtotal)}
            </Text>
          </View>
          <AppButton
            title="Xem phiếu"
            onPress={() => router.push('/(tabs)/orders')}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  controls: { padding: spacing.md, gap: spacing.sm },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stockChip: {
    borderWidth: 1,
    borderRadius: radius.field,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
  columnWrapper: { gap: spacing.sm, paddingHorizontal: spacing.md },
  listContent: { gap: spacing.sm, paddingBottom: 110 },
  bottomBar: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barCount: { fontFamily: fonts.bold, fontSize: 14 },
  barTotal: { fontFamily: fonts.medium, fontSize: 13 },
});
