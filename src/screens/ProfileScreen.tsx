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
    const { colors } = useTheme();
    const { user, logout } = useAuth();

    const profile = user || DEMO_ACCOUNT.profile;

    const avatarSource = profile.avatarUrl?.startsWith('http') ? {uri: profile.avatarUrl}
                        : require('@/assets/images/store_default_avatar.png');
    function handleLogout() {
        Alert.alert('Log Out', 'Are you sure you want to log out of your account?', [
        { text: 'Cancel', style: 'cancel' },
        {
            text: 'Log Out',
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
                  <Text style={[profileStyles.editButtonText, { color: colors.text }]}>Edit Profile</Text>
                </Pressable>
            </View>
          </View>

            {/*Account & Security*/}
            <Card title="Account & Security">
              <SettingRow
                icon="shield-checkmark-outline"
                title="Security"
                value="Password & 2FA"
                onPress={() => Alert.alert('Security', 'Change password')}   
              />
              <SettingRow
                icon="phone-portrait-outline"
                title="Manage devices"
                value="2 active"                                            
                onPress={() => Alert.alert('Manage devices', 'List of devices')}
              />
              <SettingRow
                icon="people-outline"
                title="Manage staff"
                value="4 members"
                isLast                                                       
                onPress={() => Alert.alert('Manage staff', 'List of store staff')}
              />
            </Card>

            {/*card: preferences */}
             <Card title="Preferences">
              <SettingRow
                icon="language-outline"
                title="Language"
                value="English"
                onPress={() => Alert.alert('Language', 'Choose Language')}
              />
              <SettingRow
                icon="document-text-outline"
                title="Privacy & Policy"
                isLast
                onPress={() => Alert.alert('Privacy & Policy', 'Terms of service')}
              />
            </Card>

            {/*card: help & instructions */}
            <Card title="Support">
              <SettingRow
                icon="book-outline"
                title="Instruction to use app"
                onPress={() => Alert.alert('Instruction', 'User Manual')}
              />
              <SettingRow
                icon="help-buoy-outline"
                title="Help & Support"
                isLast
                onPress={() => Alert.alert('Help & Support', 'Contact TSS Support')}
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
              <Text style={[profileStyles.logoutText, { color: colors.danger }]}>Log Out</Text>
            </Pressable>
        </ScrollView>
    );
}