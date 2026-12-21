import { Pressable } from 'react-native';
import Animated, { FadeInDown, LinearTransition, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { spring } from '../theme';

// <Enter i={n}>: aparece con fade + subida, escalonado por índice (como staggerChildren en framer-motion).
export const Enter = ({ i = 0, style, children }) => (
  <Animated.View entering={FadeInDown.delay(i * 70).springify().damping(spring.damping)} layout={LinearTransition.springify()} style={style}>
    {children}
  </Animated.View>
);

const AP = Animated.createAnimatedComponent(Pressable);
// <Tap>: escala al presionar (whileTap).
export function Tap({ style, onPress, children, ...p }) {
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  // Reanimated shared values are intentionally updated by press events, not during render.
  // eslint-disable-next-line react-hooks/immutability -- Reanimated updates shared values from event callbacks.
  const pressIn = () => { s.value = withSpring(0.95, spring); };
  // eslint-disable-next-line react-hooks/immutability -- Reanimated updates shared values from event callbacks.
  const pressOut = () => { s.value = withSpring(1, spring); };
  return (
    <AP onPressIn={pressIn} onPressOut={pressOut} onPress={onPress} style={[style, a]} {...p}>
      {children}
    </AP>
  );
}
