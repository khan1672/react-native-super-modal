import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import {
  View,
  Modal,
  Animated,
  StyleSheet,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import type { SuperModalProps, AnimationType, ModalPosition } from '../types';
import { getModalInterpolations, getBackdropOpacity, runTiming } from '../animations';
import { useSwipeToClose } from '../gestures';
import { useBackHandler, useKeyboardAware, useAutoDismiss } from '../hooks';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const DEFAULT_DURATION = 250;

function SuperModalComponent({
  visible,
  onClose,
  animation = 'fade',
  duration = DEFAULT_DURATION,
  backdropOpacity = 0.5,
  closeOnBackdropPress = true,
  swipeToClose = false,
  position = 'center',
  keyboardAware = true,
  lazy = true,
  portal = true,
  preventClose = false,
  style,
  backdropColor = 'black',
  blurBackdrop = false,
  zIndex,
  autoDismiss = null,
  onOpen,
  onAnimationEnd,
  onSwipeComplete,
  onBackdropPress,
  testID,
  children,
}: SuperModalProps) {
  const progress = useRef(new Animated.Value(0)).current;
  const [exitDone, setExitDone] = useState(true);
  useEffect(() => {
    if (visible) setExitDone(false);
  }, [visible]);
  const shouldMount = !lazy || visible || !exitDone;

  const handleClose = useCallback(() => {
    if (preventClose) return;
    onClose();
  }, [onClose, preventClose]);

  useBackHandler(visible, handleClose, preventClose);
  const keyboardHeight = useKeyboardAware(keyboardAware && visible);
  useAutoDismiss(visible, autoDismiss, handleClose);

  const { panResponder, translateY: swipeTranslateY } = useSwipeToClose(
    position,
    handleClose,
    onSwipeComplete,
    preventClose
  );

  useEffect(() => {
    if (!shouldMount) return;
    const toValue = visible ? 1 : 0;
    runTiming(progress, toValue, duration, () => {
      if (visible) {
        onOpen?.();
      } else {
        setExitDone(true);
      }
      onAnimationEnd?.(visible);
    });
  }, [visible, shouldMount]);

  const backdropOpacityStyle = useMemo(() => {
    const opacity = getBackdropOpacity(progress).interpolate({
      inputRange: [0, 1],
      outputRange: [0, backdropOpacity],
    });
    return { opacity };
  }, [progress, backdropOpacity]);

  const { opacity, transform } = useMemo(
    () => getModalInterpolations(progress, animation, position),
    [progress, animation, position]
  );

  const contentTranslateY = useMemo(() => {
    if (swipeToClose && (position === 'bottom' || position === 'top')) {
      return Animated.add(transform.translateY, swipeTranslateY);
    }
    return transform.translateY;
  }, [transform.translateY, swipeToClose, position, swipeTranslateY]);

  const positionStyle = useMemo((): Record<string, unknown> => {
    const base: Record<string, unknown> = { position: 'absolute' as const };
    if (position === 'fullscreen') {
      base.left = 0;
      base.right = 0;
      base.top = 0;
      base.bottom = 0;
      base.width = SCREEN_WIDTH;
      base.height = SCREEN_HEIGHT;
    } else if (position === 'center') {
      base.left = 0;
      base.right = 0;
      base.top = 0;
      base.bottom = 0;
      base.justifyContent = 'center';
      base.alignItems = 'center';
    } else if (position === 'bottom') {
      base.left = 0;
      base.right = 0;
      base.bottom = 0;
    } else {
      base.left = 0;
      base.right = 0;
      base.top = 0;
    }
    return base;
  }, [position]);

  const handleBackdropPress = useCallback(() => {
    onBackdropPress?.();
    if (closeOnBackdropPress && !preventClose) handleClose();
  }, [closeOnBackdropPress, preventClose, handleClose, onBackdropPress]);

  if (!shouldMount) return null;

  const Wrapper = portal ? Modal : View;
  const wrapperProps = portal
    ? {
        visible: true as boolean,
        transparent: true,
        animationType: 'none' as const,
        onRequestClose: handleClose,
        statusBarTranslucent: true,
      }
    : {};

  const keyboardOffset = keyboardAware ? keyboardHeight : 0;
  const contentContainerStyle = [
    styles.contentContainer,
    positionStyle,
    position === 'center' && !(position === 'fullscreen') && styles.centerContent,
    position === 'bottom' && { marginBottom: keyboardOffset },
    position === 'top' && { marginTop: keyboardOffset },
    style,
    zIndex != null && { zIndex },
  ];

  const overlayStyle = [
    styles.overlay,
    { zIndex: zIndex ?? 9999 },
    !portal && styles.overlayNonPortal,
  ];

  return (
    <Wrapper {...wrapperProps}>
      <View
        style={overlayStyle}
        pointerEvents="box-none"
        testID={testID}
      >
        <TouchableWithoutFeedback onPress={handleBackdropPress} accessible={false}>
          <Animated.View
            style={[
              styles.backdrop,
              { backgroundColor: backdropColor },
              backdropOpacityStyle,
            ]}
            pointerEvents={visible ? 'auto' : 'none'}
          />
        </TouchableWithoutFeedback>
        <Animated.View
          style={[
            contentContainerStyle,
            {
              opacity: animation === 'none' ? 1 : opacity,
              transform: [
                { translateY: contentTranslateY },
                { scale: transform.scale },
              ],
            },
          ]}
          pointerEvents="box-none"
          accessibilityViewIsModal={true}
          accessibilityRole="alert"
          accessibilityLabel="Dialog"
          accessibilityLiveRegion="polite"
          {...(swipeToClose && (position === 'bottom' || position === 'top') ? panResponder.panHandlers : {})}
        >
          {children}
        </Animated.View>
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayNonPortal: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  contentContainer: {
    margin: 24,
    maxWidth: '100%',
    maxHeight: '100%',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const SuperModal = React.memo(SuperModalComponent);
