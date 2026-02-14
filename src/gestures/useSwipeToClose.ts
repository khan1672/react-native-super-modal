import { useRef, useCallback } from 'react';
import { Animated, PanResponder } from 'react-native';
import type { ModalPosition } from '../types';

const VELOCITY_THRESHOLD = 0.3;
const DISMISS_THRESHOLD = 0.25;

export function useSwipeToClose(
  position: ModalPosition,
  onClose: () => void,
  onSwipeComplete?: () => void,
  preventClose?: boolean
) {
  const translateY = useRef(new Animated.Value(0)).current;
  const preventCloseRef = useRef(preventClose);
  preventCloseRef.current = preventClose;

  const getSwipeDirection = useCallback(() => {
    if (position === 'bottom') return 'down';
    if (position === 'top') return 'up';
    return 'down';
  }, [position]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !preventCloseRef.current,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        const { dy } = gestureState;
        const direction = getSwipeDirection();
        if (direction === 'down') return dy > 5;
        if (direction === 'up') return dy < -5;
        return false;
      },
      onPanResponderMove: (_, gestureState) => {
        const { dy } = gestureState;
        const direction = getSwipeDirection();
        const value = direction === 'down' ? Math.max(0, dy) : Math.min(0, dy);
        translateY.setValue(value);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dy, vy } = gestureState;
        const direction = getSwipeDirection();
        const shouldDismiss =
          direction === 'down'
            ? dy > 100 || vy > VELOCITY_THRESHOLD
            : dy < -100 || vy < -VELOCITY_THRESHOLD;

        if (shouldDismiss && !preventCloseRef.current) {
          const toValue = direction === 'down' ? 500 : -500;
          Animated.timing(translateY, {
            toValue,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            translateY.setValue(0);
            onSwipeComplete?.();
            onClose();
          });
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 65,
            friction: 11,
          }).start();
        }
      },
    })
  ).current;

  return { panResponder, translateY };
}
