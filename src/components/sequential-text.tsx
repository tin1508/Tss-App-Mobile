import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, TextStyle, View } from 'react-native';

type WordProps = {
  children: React.ReactNode;
  delay: number;
  style?: StyleProp<TextStyle>;
};

function Word({ children, delay, style }: WordProps) {
  const p = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(p, { toValue: 1, duration: 600, delay,
      easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.Text style={[style, {
      opacity: p,
      transform: [{ translateY: p.interpolate({ inputRange: [0,1], outputRange: [10, 0] }) }],
    }]}>{children}</Animated.Text>
  );
}

type Props = {
    text: string;
    startDelay?: number;
    stagger?: number;
    textStyle?: StyleProp<TextStyle>;
}
export function SequentialText({ text, startDelay = 700, stagger = 240, textStyle }: Props) {
  const words = text.split(' ');
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
      {words.map((w, i) => (
        <Word key={i} delay={startDelay + i * stagger} style={textStyle}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </Word>
      ))}
    </View>
  );
}