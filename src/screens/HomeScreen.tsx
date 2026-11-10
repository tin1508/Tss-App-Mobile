import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useGlobalStyles } from "@/hooks/use-global-styles";
import { useTheme } from "@/hooks/use-theme";
import {HomeStyles} from '@/styles/HomeStyles';

export function HomeScreen(){
    const {colors} = useTheme();
    const globalStyles = useGlobalStyles();
    
    return (
        <ScrollView
            style={[HomeStyles.container, { backgroundColor: colors.background }]}
            contentContainerStyle={HomeStyles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            {/*Welcome & Quick Logout */}
            <View style={HomeStyles.headerRow}>
                <View>
                    <Text style={globalStyles.textMuted}>Xin chào,</Text>
                    <Text style={[globalStyles.title, HomeStyles.greetingText]}>
                        Chủ cửa hàng
                    </Text>
                </View>
                {/* <Pressable
                    onPress={handleLogout}
                    style={[HomeStyles.logoutBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}
                    hitSlop={8}
                >
                    <Ionicons name="log-out-outline" size={20} color={colors.danger} />
                </Pressable> */}
            </View>
        </ScrollView>
    );
}