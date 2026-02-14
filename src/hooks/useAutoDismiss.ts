import { useEffect, useRef, useCallback } from 'react';

/**
 * Call onClose after delay ms when visible becomes true. Cleans up on unmount or when visible turns false.
 */
export function useAutoDismiss(
  visible: boolean,
  delay: number | null | undefined,
  onClose: () => void
): void {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!visible || delay == null || delay <= 0) return;
    timeoutRef.current = setTimeout(() => {
      onCloseRef.current();
    }, delay);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    };
  }, [visible, delay]);
}
