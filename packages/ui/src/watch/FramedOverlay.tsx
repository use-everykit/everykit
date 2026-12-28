import { useContext, useLayoutEffect, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { FirstFocus, useBorrowedFocus } from '../base';
import { CoveredContext } from './covered';

interface FramedOverlayProps {
  /** Read aloud when it opens. */
  readonly label: string;
  readonly children: ReactNode;
}

/** Lies over the page of a drawn watch, where a modal would cover everything around the watch too. */
const FramedOverlay: FC<FramedOverlayProps> = ({ label, children }) => {
  const setIsCovered = useContext(CoveredContext)?.setIsCovered;
  useBorrowedFocus();

  useLayoutEffect(() => {
    setIsCovered?.(true);
    return (): void => setIsCovered?.(false);
  }, [setIsCovered]);

  return (
    <View role="dialog" aria-label={label} style={StyleSheet.absoluteFill}>
      <CoveredContext value={null}>
        <FirstFocus>{children}</FirstFocus>
      </CoveredContext>
    </View>
  );
};

export { FramedOverlay, type FramedOverlayProps };
