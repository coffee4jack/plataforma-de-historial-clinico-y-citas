import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
import Animated, { Easing, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { useTema, fondo, luz } from '../theme';

function Luz({ i, n, color, t, w, h, size, maxOp, a0, a1 }) {
  const st = useAnimatedStyle(() => {
    const u = (t.value + i / n) % 1;
    const o = Math.sin(Math.PI * u);
    const alto = 0.5 + 0.5 * Math.sin(2 * Math.PI * u + i * 1.7);
    return {
      opacity: o * o * maxOp,
      transform: [
        { translateX: w * (0.5 + 0.35 * Math.sin(2 * Math.PI * u + i * 2.1)) - size / 2 },
        { translateY: h * (a0 + (a1 - a0) * alto) - size / 2 },
        { scaleY: 0.8 + 0.4 * alto },
      ],
    };
  });
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: size, height: size }, st]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={`l${i}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity="1" />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#l${i})`} />
      </Svg>
    </Animated.View>
  );
}

export default function Bg() {
  const { modo } = useTema();
  const { width: w, height: h } = useWindowDimensions();
  const t = useSharedValue(0);
  useEffect(() => { t.value = withRepeat(withTiming(1, { duration: luz.cicloMs, easing: Easing.linear }), -1, false); }, [t]);
  const colores = luz.colores[modo];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={fondo.colores[modo]} start={fondo.start} end={fondo.end} style={StyleSheet.absoluteFill} />
      {luz.activa[modo] && colores.map((col, i) => (
        <Luz key={`${modo}${i}`} i={i} n={colores.length} color={col} t={t} w={w} h={h} size={w * luz.tamano} maxOp={luz.opacidad[modo]} a0={luz.altura[0]} a1={luz.altura[1]} />
      ))}
    </View>
  );
}
