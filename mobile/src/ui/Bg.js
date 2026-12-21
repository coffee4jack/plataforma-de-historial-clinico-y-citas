import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { gradient as g } from '../theme';

function Orb({ i, color, size, x, y, dx, dy }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: g.orbSpeed + i * 2500, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [i, t]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: dx * t.value }, { translateY: dy * t.value }, { scale: 1 + 0.25 * t.value }] }));
  return (
    <Animated.View style={[{ position: 'absolute', left: x, top: y, width: size, height: size }, st]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={`o${i}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={g.orbOpacity} />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#o${i})`} />
      </Svg>
    </Animated.View>
  );
}

export default function Bg() {
  const { width: w, height: h } = useWindowDimensions();
  const P = [[-0.4, -0.05, 0.5, 0.1], [0.3, 0.25, -0.5, -0.1], [-0.2, 0.6, 0.4, -0.15]];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={g.colors} start={g.start} end={g.end} style={StyleSheet.absoluteFill} />
      {g.orbs.map((col, i) => (
        <Orb key={i} i={i} color={col} size={w * 1.1} x={w * P[i % 3][0]} y={h * P[i % 3][1]} dx={w * P[i % 3][2]} dy={h * P[i % 3][3]} />
      ))}
    </View>
  );
}
