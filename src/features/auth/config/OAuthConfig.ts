export const OAuthConfig = {
    google: {
        webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
        // iosClientId: process.env.EXPO_PUBLIC_IOS_CLIENT_ID ?? '',
        webRedirectUri: 'http://localhost:8081/authenticate',
        nativeRedirectUri: 'tssapp://authenticate',
        scopes: ['openid', 'profile', 'email'],
        discoveryUrl: 'https://accounts.google.com'
    }
};