import { Pressable } from 'react-native';
import Animated, { Easing, Keyframe, LinearTransition, useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { motion } from '../theme';

// Keyframe nuevo por uso: sus métodos duration/delay modifican el objeto.
const entra = () => new Keyframe({
  0: { opacity: 0, transform: [{ translateY: 8 }] },
  100: { opacity: 1, transform: [{ translateY: 0 }], easing: Easing.out(Easing.cubic) },
});

// <Enter i={n}>: aparece con fundido y desplazamiento mínimo, escalonado. Sin rebote.
export const Enter = ({ i = 0, style, children }) => (
  <Animated.View entering={entra().duration(motion.duracion).delay(Math.min(i, 8) * motion.escalonado)} layout={LinearTransition.duration(motion.duracion)} style={style}>
    {children}
  </Animated.View>
);

const AP = Animated.createAnimatedComponent(Pressable);

// <Tap>: respuesta sutil al presionar.
export function Tap({ style, onPress, children, ...p }) {
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }], opacity: 1 - (1 - s.value) * 4 }));
  // eslint-disable-next-line react-hooks/immutability -- Reanimated actualiza shared values desde eventos.
  const pressIn = () => { s.value = withTiming(0.98, { duration: 100 }); };
  // eslint-disable-next-line react-hooks/immutability -- Reanimated actualiza shared values desde eventos.
  const pressOut = () => { s.value = withTiming(1, { duration: 160 }); };
  return <AP hitSlop={8} onPressIn={pressIn} onPressOut={pressOut} onPress={onPress} style={[style, a]} {...p}>{children}</AP>;
}
