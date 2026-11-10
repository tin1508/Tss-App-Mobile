import { useState, useRef, useEffect, useMemo } from "react";
import { Animated, Easing, Image, StyleSheet, View } from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import { useTheme } from "@/hooks/use-theme";
import { SequentialText } from "@/components/sequential-text";
import { splashStyles, LOGO } from "@/styles/SplashScreenStyles";

const MIN_VISIBLE_MS = 2800;

type Props = {
    ready?: boolean;
    onFinish: () => void;
};

export function SplashScreen({ready = true, onFinish}: Props){
    const { colors } = useTheme();
    const styles = useMemo(() => splashStyles(colors), [colors]);
    const [float] = useState(() => new Animated.Value(0));
    const [exit] = useState(() => new Animated.Value(1));
    const [minElapsed, setMinElapsed] = useState(false);
    const started = useRef(false);

    useEffect(() => {
    const bob = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    bob.start();
        const timer = setTimeout(() => setMinElapsed(true), MIN_VISIBLE_MS);
        return () => {
        bob.stop();
        clearTimeout(timer);
        };
    }, [float]);

  
    useEffect(() => {
        if (!ready || !minElapsed || started.current) return;
        started.current = true;
        Animated.timing(exit, { toValue: 0, duration: 380, useNativeDriver: true }).start(
        ({ finished }) => finished && onFinish(),
        );
    }, [ready, minElapsed, exit, onFinish]);

    const floatY = float.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });

    return (
        <Animated.View style={[StyleSheet.absoluteFill, styles.root, { opacity: exit }]}>
      <LinearGradient colors={colors.gradient} style={StyleSheet.absoluteFill} />

      <View style={styles.center}>
        <Animated.View style={[styles.logoGroup, { transform: [{ translateY: floatY }] }]}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={{ width: LOGO, height: LOGO }}
            resizeMode="contain"
          />
        </Animated.View>

        <View style={styles.below}>
          <SequentialText text="Manage Smarter, Sell Better" textStyle={styles.slogan} />
        </View>
      </View>
    </Animated.View>
  );
};