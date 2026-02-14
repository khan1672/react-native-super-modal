import type { ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type AnimationType = 'fade' | 'slide' | 'scale' | 'none';

export type ModalPosition = 'center' | 'bottom' | 'top' | 'fullscreen';

export interface ThemeTokens {
  background: string;
  radius: number;
  backdrop: string;
  shadow?: ViewStyle['shadowColor'];
}

export interface SuperModalProps {
  /** Controls modal visibility */
  visible: boolean;
  /** Called when modal should close */
  onClose: () => void;
  /** Entrance/exit animation */
  animation?: AnimationType;
  /** Animation duration (ms) */
  duration?: number;
  /** Backdrop darkness 0–1 */
  backdropOpacity?: number;
  /** Tap backdrop to close */
  closeOnBackdropPress?: boolean;
  /** Enable swipe to dismiss */
  swipeToClose?: boolean;
  /** Modal placement */
  position?: ModalPosition;
  /** Move modal with keyboard */
  keyboardAware?: boolean;
  /** Mount only when visible */
  lazy?: boolean;
  /** Render above app root (uses RN Modal) */
  portal?: boolean;
  /** Disable all dismiss actions */
  preventClose?: boolean;
  /** Modal container styling */
  style?: ViewStyle;
  /** Backdrop color */
  backdropColor?: string;
  /** Enable blur effect (requires @react-native-community/blur or similar) */
  blurBackdrop?: boolean;
  /** Layer control for stacking */
  zIndex?: number;
  /** Auto-close after this many ms */
  autoDismiss?: number | null;
  /** Fired after open animation */
  onOpen?: () => void;
  /** Fired after enter/exit animation */
  onAnimationEnd?: (visible: boolean) => void;
  /** Called when swipe dismiss completes */
  onSwipeComplete?: () => void;
  /** Backdrop press callback */
  onBackdropPress?: () => void;
  /** Testing identifier */
  testID?: string;
  /** Modal content */
  children: ReactNode;
}

export interface SuperModalRef {
  close: () => void;
}
