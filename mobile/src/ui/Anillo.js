import { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTema } from '../theme';
import { T } from './kit';

const AC = Animated.createAnimatedComponent(Circle);
const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Anillo de progreso con animación suave (sin rebote).
export default function Anillo({ valor, meta, tam = 160, grosor = 12, etiqueta }) {
  const { c } = useTema();
  const r = (tam - grosor) / 2;
  const perim = 2 * Math.PI * r;
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(Math.min(valor / meta, 1), { duration: 700, easing: Easing.out(Easing.cubic) }); }, [valor, meta, p]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: perim * (1 - p.value) }));
  return (
    <View style={{ width: tam, height: tam, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={tam} height={tam} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={tam / 2} cy={tam / 2} r={r} stroke={c.line} strokeWidth={grosor} fill="none" />
        <AC cx={tam / 2} cy={tam / 2} r={r} stroke={c.accent} strokeWidth={grosor} fill="none" strokeLinecap="round" strokeDasharray={perim} animatedProps={props} />
      </Svg>
      <T v="h1" style={{ fontSize: 32 }}>{miles(valor)}</T>
      <T v="mute">{etiqueta}</T>
    </View>
  );
}
