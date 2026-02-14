import { useEffect, useState, useCallback } from 'react';
import { Keyboard } from 'react-native';

/**
 * Returns keyboard height (or 0). Use to offset modal content when keyboard is visible.
 */
export function useKeyboardAware(enabled: boolean): number {
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const onShow = useCallback((e: { endCoordinates: { height: number } }) => {
    setKeyboardHeight(e.endCoordinates.height);
  }, []);
  const onHide = useCallback(() => setKeyboardHeight(0), []);

  useEffect(() => {
    if (!enabled) return;
    const showSub = Keyboard.addListener('keyboardDidShow', onShow);
    const hideSub = Keyboard.addListener('keyboardDidHide', onHide);
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [enabled, onShow, onHide]);

  return keyboardHeight;
}
