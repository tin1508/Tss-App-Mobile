import { View, Text, StyleSheet } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

WebBrowser.maybeCompleteAuthSession();
export default function Authenticate(){
    const params = useLocalSearchParams();

    useEffect(() => {
        console.log('OAuth callback params:', params);
        console.log('Authorization code:', params.code);
    }, [params]);
    return (
        <View style={styles.container}>
            <Text>Completing Google authentication...</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});