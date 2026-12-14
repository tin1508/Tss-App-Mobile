import * as AuthSession from 'expo-auth-session';
import { OAuthConfig } from '../config/OAuthConfig';
import { Platform } from 'react-native';

export function getGoogleRedirectUri(){
  if(Platform.OS === 'web'){
    return OAuthConfig.google.webRedirectUri;
  }
  return AuthSession.makeRedirectUri({
    native: OAuthConfig.google.nativeRedirectUri,
  });
}