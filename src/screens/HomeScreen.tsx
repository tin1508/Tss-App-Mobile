import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { type Href, router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { CATEGORY_LABELS } from '@/constants/categories';
import { useAuth } from '@/features/auth/AuthContext';
import { DEMO_ACCOUNT } from '@/features/auth/data/demoAccount';
import { PRODUCTS } from '@/features/catalog/data/products';
import { useLanguage } from '@/features/language/LanguageContext';
import { useSale } from '@/features/sale/SaleContext';
import { useGlobalStyles } from '@/hooks/use-global-styles';
import { useTheme } from '@/hooks/use-theme';
import { HomeStyles } from '@/styles/HomeStyles';
import { fonts, radius, spacing } from '@/theme/theme';
import { formatMoney } from '@/utils/formatMoney';

export function HomeScreen() {
  const { colors } = useTheme();
  const globalStyles = useGlobalStyles();
  const { user } = useAuth();
  const { language } = useLanguage();
  const { priceOverrides, submittedSlip } = useSale();

  const displayName = user?.userName || DEMO_ACCOUNT.profile.userName;
  const totalStock = PRODUCTS.reduce((sum, item) => sum + item.stock, 0);
  const todayOrders = submittedSlip ? 7 : 6; // Mock daily orders + newly submitted slip

  const isVi = language === 'vi';

  return (
    <ScrollView
      style={[HomeStyles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={HomeStyles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={HomeStyles.headerRow}>
        <View>
          <Text style={globalStyles.textMuted}>
            {isVi ? 'Xin chào,' : 'Welcome,'}
          </Text>
          <Text style={[globalStyles.title, HomeStyles.greetingText]}>
            {displayName}
          </Text>
        </View>
        <Pressable
          onPress={() => router.push('/(tabs)/profile')}
          style={[
            styles.settingsBtn,
            { backgroundColor: '#2563EB', borderColor: '#3B82F6' },
          ]}
          hitSlop={8}
        >
          <Ionicons name="settings" size={22} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Summary Stats Card */}
      <View
        style={[
          HomeStyles.statsCard,
          styles.statsBorder,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={HomeStyles.statItem}>
          <Text style={[HomeStyles.statNumber, { color: colors.primary }]}>
            {PRODUCTS.length}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>
            {isVi ? 'Mặt hàng' : 'Items'}
          </Text>
        </View>

        <View
          style={[HomeStyles.statDivider, { backgroundColor: colors.border }]}
        />

        <View style={HomeStyles.statItem}>
          <Text style={[HomeStyles.statNumber, { color: '#4CAF50' }]}>
            {totalStock}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>
            {isVi ? 'Tổng tồn kho' : 'Total stock'}
          </Text>
        </View>

        <View
          style={[HomeStyles.statDivider, { backgroundColor: colors.border }]}
        />

        <View style={HomeStyles.statItem}>
          <Text style={[HomeStyles.statNumber, { color: colors.text }]}>
            {todayOrders}
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>
            {isVi ? 'Đơn hôm nay' : 'Orders today'}
          </Text>
        </View>
      </View>

      {/* Catalog Section Header */}
      <View style={HomeStyles.sectionHeader}>
        <Text style={[HomeStyles.sectionTitle, { color: colors.text }]}>
          {isVi ? 'Danh mục hàng hóa' : 'Product Catalog'}
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: 13 }}>
          {PRODUCTS.length} {isVi ? 'sản phẩm' : 'products'}
        </Text>
      </View>

      {/* Product Overview Cards */}
      <View style={styles.list}>
        {PRODUCTS.map((item) => {
          const price = priceOverrides[item.id] ?? item.price;
          const outOfStock = item.stock <= 0;

          return (
            <Pressable
              key={item.id}
              onPress={() => router.push(`/product?id=${item.id}` as Href)}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
                pressed && { opacity: 0.85 },
              ]}
            >
              <View style={styles.cardTop}>
                <Text
                  style={[styles.productName, { color: colors.text }]}
                  numberOfLines={2}
                >
                  {item.name}
                </Text>
                <View
                  style={[
                    styles.stockBadge,
                    {
                      backgroundColor: outOfStock ? '#FEE2E2' : '#E8F5E9',
                    },
                  ]}
                >
                  <Ionicons
                    name="cube-outline"
                    size={13}
                    color={outOfStock ? colors.danger : '#2E7D32'}
                  />
                  <Text
                    style={[
                      styles.stockText,
                      { color: outOfStock ? colors.danger : '#2E7D32' },
                    ]}
                  >
                    {isVi ? `Tồn: ${item.stock}` : `Stock: ${item.stock}`}
                  </Text>
                </View>
              </View>

              <Text style={[styles.skuText, { color: colors.textMuted }]}>
                SKU: {item.sku ?? item.id.toUpperCase()} •{' '}
                {CATEGORY_LABELS[item.category]}
              </Text>

              <View
                style={[styles.divider, { backgroundColor: colors.border }]}
              />

              <View style={styles.cardBottom}>
                <View style={styles.barcodeRow}>
                  <MaterialCommunityIcons
                    name="barcode"
                    size={18}
                    color={colors.textMuted}
                  />
                  <Text style={[styles.barcodeText, { color: colors.textMuted }]}>
                    {item.barcode ?? '8930000000000'}
                  </Text>
                </View>
                <Text style={[styles.priceText, { color: colors.primary }]}>
                  {formatMoney(price)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBorder: {
    borderWidth: 1,
  },
  list: {
    gap: spacing.sm + 4,
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.xs + 2,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  productName: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.field,
  },
  stockText: {
    fontFamily: fonts.bold,
    fontSize: 12,
  },
  skuText: {
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginVertical: spacing.xs,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barcodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  barcodeText: {
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  priceText: {
    fontFamily: fonts.extrabold,
    fontSize: 17,
  },
});
