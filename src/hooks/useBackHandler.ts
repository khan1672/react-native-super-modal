import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/**
 * Handle Android hardware back button. Calls onClose when back is pressed.
 * Only active when visible and when preventClose is false.
 */
export function useBackHandler(visible: boolean, onClose: () => void, preventClose: boolean): void {
  useEffect(() => {
    if (!visible || preventClose) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [visible, onClose, preventClose]);
}
