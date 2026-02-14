import { Animated } from 'react-native';
import type { AnimationType, ModalPosition } from '../types';

/** Get transform and opacity interpolations for modal content (progress 0 = closed, 1 = open) */
export function getModalInterpolations(
  progress: Animated.Value,
  animation: AnimationType,
  position: ModalPosition
): { opacity: Animated.AnimatedInterpolation<number>; transform: { translateY: Animated.AnimatedInterpolation<number>; scale: Animated.AnimatedInterpolation<number> } } {
  const slideDistance = 400;
  const opacity = animation === 'fade' || animation === 'scale'
    ? progress
    : progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1] });
  const translateY = animation === 'slide'
    ? progress.interpolate({
        inputRange: [0, 1],
        outputRange: position === 'top' ? [-slideDistance, 0] : position === 'bottom' ? [slideDistance, 0] : [30, 0],
      })
    : progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0] });
  const scale = animation === 'scale'
    ? progress.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] })
    : progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1] });
  return { opacity, transform: { translateY, scale } };
}

export function getBackdropOpacity(progress: Animated.Value): Animated.AnimatedInterpolation<number> {
  return progress.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
}

export function runTiming(
  value: Animated.Value,
  toValue: number,
  duration: number,
  onDone?: () => void
): Animated.CompositeAnimation {
  const anim = Animated.timing(value, {
    toValue,
    duration,
    useNativeDriver: true,
  });
  if (onDone) anim.start(onDone);
  else anim.start();
  return anim;
}
