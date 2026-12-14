import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '@/features/language/LanguageContext';
import { useTheme } from '@/hooks/use-theme';
import { makeTabScreenOptions } from '@/styles/TabsStyles';

export default function TabLayout() {
  const { colors, isDark } = useTheme();
  const { t } = useLanguage();
  const screenOptions = useMemo(
    () => makeTabScreenOptions(colors, isDark),
    [colors, isDark]
  );

  return (
    <Tabs screenOptions={screenOptions}>
      {/* 1. Overview */}
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={24}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      {/* 2. Catalog */}
      <Tabs.Screen
        name="products"
        options={{
          title: t.tabs.products,
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'grid' : 'grid-outline'}
              size={22}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      {/* 3. Raised Center Barcode Scan Button */}
      <Tabs.Screen
        name="scan"
        options={{
          title: t.tabs.scan,
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.scanButton,
                {
                  backgroundColor: colors.primary,
                  shadowColor: colors.primary,
                  opacity: focused ? 1 : 0.95,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="barcode-scan"
                size={26}
                color={colors.onPrimary}
              />
            </View>
          ),
        }}
      />
      {/* 4. Order Slip */}
      <Tabs.Screen
        name="orders"
        options={{
          title: t.tabs.orders,
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'receipt' : 'receipt-outline'}
              size={22}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      {/* 5. Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          title: t.tabs.profile,
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={22}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  scanButton: {
    width: 58,
    height: 58,
    borderRadius: 20,
    marginTop: -22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
