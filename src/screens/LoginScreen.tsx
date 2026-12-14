import {
  Pressable,
  Text,
  TextInput,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useEffect, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import { discovery } from 'expo-auth-session/providers/google';

import { authenticate } from '@/features/auth/service/authService';
import { useTheme } from '@/hooks/use-theme';
import { useGlobalStyles } from '@/hooks/use-global-styles';
import { router } from 'expo-router';
import { useAuth } from '@/features/auth/AuthContext';
import { loginStyles } from '@/styles/LoginStyles';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

import { OAuthConfig } from '@/features/auth/config/OAuthConfig';
import { getGoogleRedirectUri } from '@/features/auth/service/googleAuthService';

export function LoginScreen(){
    const {colors} = useTheme();
    const {login, googleLogin} = useAuth();
    const globalStyles = useGlobalStyles();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [request, response, promptAsync] = AuthSession.useAuthRequest(
      {
        clientId: OAuthConfig.google.webClientId,
        scopes: OAuthConfig.google.scopes,
        redirectUri: getGoogleRedirectUri(),
      },
      discovery
    )
    useEffect(() => {
      // console.log('Google OAuth response:', response);

      if (response?.type === 'success') {
        console.log('Google OAuth succeeded!');
        console.log('Authorization code:', response.params.code);

        googleLogin();
        router.replace('/');
      }

      if (response?.type === 'error') {
        console.error('Google OAuth error:', response.error);
        setMessage('Google sign-in failed. Please try again.');
      }

      if (response?.type === 'dismiss') {
        console.log('OAuth browser dismissed.');
      }
    }, [response]);
    async function handleLogin() {

        if(!username.trim() || !password) {
            setMessage("Please enter both username and password.");
            return;
        }

        setLoading(true);
        setMessage("");

        const success = await authenticate(username, password);
        setLoading(false);

        if(success) {
            setMessage("Login successful!");
            login(success);
            router.replace('/');
        }
        else setMessage("Invalid username or password.");
    }

    // async function handleGoogleLogin(){
    //    try {
    //     console.log('Starting Google OAuth...');
    //     console.log('Redirect URI:', getGoogleRedirectUri());
    //     console.log('Request redirect URI:', request?.redirectUri);

    //     const result = await promptAsync();

    //     console.log('PROMPT RESULT:', result);
    //   } catch (error) {
    //     console.error('GOOGLE PROMPT ERROR:', error);
    //   }
    // }

    return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* top section*/}
        <View style={loginStyles.heroContainer}>
          <Ionicons name="cart-outline" size={72} color="#2E7D32" />
          <Text style={loginStyles.heroBadgeText}>TSS APP - Grocery Management</Text>
          <Text style={loginStyles.heroSubtitle}>Manage Smarter, Sell Better</Text>
        </View>
        {/* bottom card */}
        <View style={[loginStyles.sheetContainer, { backgroundColor: colors.surface }]}>
          <View style={[loginStyles.handleBar, { backgroundColor: colors.border }]} />
          {/* heading */}
          <Text style={[globalStyles.title, loginStyles.title]}>
            Login to Access Your{'\n'}
            <Text style={{ color: colors.primary }}>Store</Text>
          </Text>
          {/* Error / Status message using globalStyles.errorText */}
          {message ? (
            <Text style={[globalStyles.errorText, loginStyles.errorText]}>{message}</Text>
          ) : null}
          <View style={loginStyles.form}>
            {/* Username Field */}
            <View style={[loginStyles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
              <FontAwesome name="user-o" size={20} color={colors.textMuted} style={loginStyles.inputIcon} />
              <TextInput
                placeholder="Enter your username or email"
                placeholderTextColor={colors.textMuted}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                style={[globalStyles.text, loginStyles.input]}
              />
            </View>
            {/* Password Field */}
            <View style={[loginStyles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textMuted} style={loginStyles.inputIcon} />
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                style={[globalStyles.text, loginStyles.input]}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={12}>
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={colors.textMuted}
                />
              </Pressable>
            </View>
            {/* Options: Remember Me & Forgot Password */}
            <View style={loginStyles.optionsRow}>
              <Pressable onPress={() => setRememberMe(!rememberMe)} style={loginStyles.checkboxContainer}>
                <View
                  style={[
                    loginStyles.checkbox,
                    rememberMe && { backgroundColor: colors.primary, borderColor: colors.primary },
                  ]}
                >
                  {rememberMe && <Ionicons name="checkmark" size={14} color="#1A1A1A" />}
                </View>
                <Text style={globalStyles.textMuted}>Remember me</Text>
              </Pressable>
              <Pressable onPress={() => alert('Forgot password clicked')}>
                <Text style={globalStyles.textMuted}>Forgot password?</Text>
              </Pressable>
            </View>
            {/* Login Button using globalStyles.button & globalStyles.buttonText */}
            <Pressable
              onPress={handleLogin}
              disabled={loading}
              style={[globalStyles.button, loading && { opacity: 0.7 }]}
            >
              <Text style={globalStyles.buttonText}>
                {loading ? 'Checking...' : 'Login'}
              </Text>
            </Pressable>
            {/* Divider */}
            {/* <View style={loginStyles.dividerRow}>
              <View style={[loginStyles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={globalStyles.textMuted}>Or sign in with</Text>
              <View style={[loginStyles.dividerLine, { backgroundColor: colors.border }]} />
            </View> */}
            {/*Google buttons */}
             
            {/* <View style={[loginStyles.socialRow, loginStyles.socialButton]}>
                  <Pressable onPress={handleGoogleLogin} disabled={!request} style={[loginStyles.socialButton, {borderColor: colors.border, backgroundColor: colors.background}]}>
                  <Ionicons name="logo-google" size={18} color="#EA4335"/>
                  <Text style={globalStyles.text}>Google</Text>
                  </Pressable>
            </View> */}

            {/* Footer */}
            <View style={loginStyles.footerRow}>
              <Text style={globalStyles.textMuted}>Don't have an account? </Text>
              <Pressable onPress={() => router.push('/register')}>
                <Text style={[globalStyles.text, { fontWeight: '500' }, {textDecorationLine: 'underline'}]}>Register to become a Store Owner</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}