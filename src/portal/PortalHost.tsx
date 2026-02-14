import React from 'react';
import { View } from 'react-native';

/**
 * Placeholder for future modal queue: render modals here when using Modal.show()/hide().
 * Currently SuperModal uses RN Modal directly for portal behavior.
 */
export function PortalHost({ children }: { children?: React.ReactNode }) {
  return <View pointerEvents="box-none" collapsable={false}>{children}</View>;
}
