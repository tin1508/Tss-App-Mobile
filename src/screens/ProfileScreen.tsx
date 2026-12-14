import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/features/auth/AuthContext';
import { useLanguage } from '@/features/language/LanguageContext';
import { useTheme } from '@/hooks/use-theme';
import { DEMO_ACCOUNT } from '@/features/auth/data/demoAccount';
import {profileStyles} from '@/styles/ProfileStyles';

// valid Ionicons names are allowed here, so a typo shows a Typescript error
type IconName = keyof typeof Ionicons.glyphMap;

// tappable row inside a card
function SettingRow({
  icon,
  title,
  value,
  onPress,
  isLast = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
  onPress?: () => void;
  isLast?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        profileStyles.row,
        !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={profileStyles.rowLeft}>
        <View style={[profileStyles.iconCircle, { backgroundColor: colors.background }]}>
          <Ionicons name={icon} size={20} color={colors.text} />
        </View>
        <Text style={[profileStyles.rowTitle, { color: colors.text }]}>{title}</Text>
      </View>
      <View style={profileStyles.rowRight}>
        {value && <Text style={[profileStyles.rowValue, { color: colors.textMuted }]}>{value}</Text>}
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>
    </Pressable>
  );
}

// a rounded box with a title
function Card({title, children} : {title: string, children: React.ReactNode}){
  const {colors} = useTheme();
  return (
    <View style={[profileStyles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[profileStyles.cardTitle, { color: colors.text }]}>{title}</Text>
      {children}
    </View>
  );
}

export function ProfileScreen(){
    const { colors, isDark, themeMode, setThemeMode } = useTheme();
    const { user, logout } = useAuth();
    const { t, setLanguage } = useLanguage();

    const profile = user || DEMO_ACCOUNT.profile;

    const avatarSource = profile.avatarUrl?.startsWith('http') ? {uri: profile.avatarUrl}
                        : require('@/assets/images/store_default_avatar.png');
    const themeLabel =
      themeMode === 'system'
        ? t.profile.themeSystem
        : themeMode === 'dark'
        ? t.profile.themeDark
        : t.profile.themeLight;

    function handleSelectTheme() {
      Alert.alert(t.profile.chooseThemeTitle, t.profile.chooseThemeMsg, [
        { text: t.profile.themeLight, onPress: () => setThemeMode('light') },
        { text: t.profile.themeDark, onPress: () => setThemeMode('dark') },
        { text: t.profile.themeSystem, onPress: () => setThemeMode('system') },
        { text: t.profile.cancel, style: 'cancel' },
      ]);
    }

    function handleSelectLanguage() {
      Alert.alert(t.profile.chooseLanguageTitle, t.profile.chooseLanguageMsg, [
        { text: 'Tiếng Việt', onPress: () => setLanguage('vi') },
        { text: 'English', onPress: () => setLanguage('en') },
        { text: t.profile.cancel, style: 'cancel' },
      ]);
    }

    function handleLogout() {
        Alert.alert(t.profile.logout, t.profile.logoutConfirm, [
        { text: t.profile.cancel, style: 'cancel' },
        {
            text: t.profile.logout,
            style: 'destructive',
            onPress: () => {
            logout();
            router.replace('/login');
            },
        },
        ]);
    }
    return(
        <ScrollView
        style={{flex: 1, backgroundColor: colors.background }}
        contentContainerStyle={profileStyles.content}
        showsVerticalScrollIndicator={false}
        >
            {/*header profile info */}
            <View style={[profileStyles.infoCard, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
              <Image source={avatarSource} style={[profileStyles.avatar]} />
              <View style={profileStyles.infoText}>
                
                <Text style={[profileStyles.userName, { color: colors.text }]} numberOfLines={1}>
                  {profile.userName}
                </Text>
                <Text style={[profileStyles.userEmail, { color: colors.textMuted }]} numberOfLines={1}>
                  {profile.email}
                </Text>
                
                <View style={[profileStyles.badge, { backgroundColor: colors.primary }]}>
                  <Text style={[profileStyles.badgeText, { color: colors.onPrimary }]}>
                    {profile.role.toUpperCase()}
                  </Text>
                </View>

                {/*edit button profile */}
                 <Pressable
                  onPress={() => router.push('/')}   // opens the edit screen (created in step 3)
                  style={({ pressed }) => [
                    profileStyles.editButton,
                    { borderColor: colors.border },
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Ionicons name="create-outline" size={14} color={colors.text} />
                  <Text style={[profileStyles.editButtonText, { color: colors.text }]}>{t.profile.editProfile}</Text>
                </Pressable>
            </View>
          </View>

            {/*Account & Security*/}
            <Card title={t.profile.accountSecurity}>
              <SettingRow
                icon="shield-checkmark-outline"
                title={t.profile.security}
                value={t.profile.securityValue}
                onPress={() => Alert.alert(t.profile.security, t.profile.securityAlert)}   
              />
              <SettingRow
                icon="phone-portrait-outline"
                title={t.profile.manageDevices}
                value={t.profile.manageDevicesValue}                                            
                onPress={() => Alert.alert(t.profile.manageDevices, t.profile.manageDevicesAlert)}
              />
              <SettingRow
                icon="people-outline"
                title={t.profile.manageStaff}
                value={t.profile.manageStaffValue}
                isLast                                                       
                onPress={() => Alert.alert(t.profile.manageStaff, t.profile.manageStaffAlert)}
              />
            </Card>

            {/*card: preferences */}
             <Card title={t.profile.preferences}>
              <SettingRow
                icon="language-outline"
                title={t.profile.language}
                value={t.profile.languageName}
                onPress={handleSelectLanguage}
              />
              <SettingRow
                icon={isDark ? 'moon-outline' : 'sunny-outline'}
                title={t.profile.theme}
                value={themeLabel}
                onPress={handleSelectTheme}
              />
              <SettingRow
                icon="document-text-outline"
                title={t.profile.privacyPolicy}
                isLast
                onPress={() => Alert.alert(t.profile.privacyPolicy, t.profile.privacyPolicyAlert)}
              />
            </Card>

            {/*card: help & instructions */}
            <Card title={t.profile.support}>
              <SettingRow
                icon="book-outline"
                title={t.profile.instruction}
                onPress={() => Alert.alert(t.profile.instruction, t.profile.instructionAlert)}
              />
              <SettingRow
                icon="help-buoy-outline"
                title={t.profile.helpSupport}
                isLast
                onPress={() => Alert.alert(t.profile.helpSupport, t.profile.helpSupportAlert)}
              />
            </Card>

            {/*logout button */}
            <Pressable
              onPress={handleLogout}
              style={({ pressed }) => [
                profileStyles.logoutButton,
                { borderColor: colors.danger },   
                pressed && { opacity: 0.8 },
              ]}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.danger} />
              <Text style={[profileStyles.logoutText, { color: colors.danger }]}>{t.profile.logout}</Text>
            </Pressable>
        </ScrollView>
    );
}