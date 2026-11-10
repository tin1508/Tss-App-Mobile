import { useMemo } from 'react';
import { Tabs } from 'expo-router';
import {FontAwesome6, Feather, MaterialCommunityIcons}  from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { makeTabScreenOptions } from '@/styles/TabsStyles';

export default function TabLayout() {
  const {colors, isDark} = useTheme();
  const screenOptions = useMemo(() => makeTabScreenOptions(colors, isDark), [colors, isDark]);

  return (
    <Tabs screenOptions={screenOptions}>
      {/* 1. Overview */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <FontAwesome6 name="chart-simple" size={24} color={focused ? colors.primary : colors.textMuted} />
          ),
        }}
      />
      {/* 5. Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <Feather name="user" size={22} color={focused ? colors.primary : colors.textMuted} />
          ),
        }}
      />
    </Tabs>
  );
}