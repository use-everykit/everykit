import { useLayoutEffect, useState, type FC, type ReactNode, type RefObject } from 'react';
import { Platform, Pressable, StyleSheet, View, type HostInstance } from 'react-native';

import { useIsRtl, useLabels, useTheme } from '../theme';
import { DirectionRoot } from './DirectionRoot';
import { FirstFocus } from './firstFocus';
import { Modal } from './Modal';
import { ALONE, PlaceContext, type Place } from './place';
import { placePopup, type Anchor, type PopupPlacement } from './popupPlacement';
import { useFocusReturn } from './useFocusReturn';
import { useInsets } from './useInsets';
import { useWindowSize } from './windowSize';

interface PopupProps {
  readonly open: boolean;
  readonly onClose: () => void;
  /** What it hangs on. */
  readonly anchorRef: RefObject<HostInstance | null>;
  /** About how high the content is, to choose between below and above. */
  readonly height: number;
  /** Stays bright in the place of the anchor while the rest dims. The popup gets as wide, within reason. */
  readonly spotlight?: ReactNode;
  /** Dims everything around the anchor, which itself stays as it is. */
  readonly cutout?: boolean;
  readonly children: ReactNode;
}

const NOWHERE: Anchor = { start: 0, top: 0, width: 0, height: 0 };

/** Square where the popup touches its anchor: at one corner, or along the whole edge. */
const placeOf = ({ side, align }: PopupPlacement, isAsWide: boolean): Place => {
  const isStartFree = !isAsWide && align !== 'start';
  const isEndFree = !isAsWide && align !== 'end';
  return {
    ...ALONE,
    topStart: side === 'above' || isStartFree,
    topEnd: side === 'above' || isEndFree,
    bottomStart: side === 'below' || isStartFree,
    bottomEnd: side === 'below' || isEndFree,
  };
};

/** Hangs on something and stays within the window. */
const Popup: FC<PopupProps> = ({
  open,
  onClose,
  anchorRef,
  height: needed,
  spotlight,
  cutout = false,
  children,
}) => {
  const labels = useLabels();
  const { colors } = useTheme();
  const insets = useInsets();
  const isMirrored = useIsRtl();
  const { width, height } = useWindowSize();
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  useFocusReturn(open);

  useLayoutEffect(() => {
    if (!open) return;
    // The page coordinates are the ones that the modal uses too, also below a status bar.
    anchorRef.current?.measure((_x, _y, anchorWidth, anchorHeight, pageX, pageY) => {
      setAnchor({
        start: isMirrored ? width - pageX - anchorWidth : pageX,
        top: pageY,
        width: anchorWidth,
        height: anchorHeight,
      });
    });
  }, [open, anchorRef, width, height, isMirrored]);

  const { start, top, ...size } = anchor ?? NOWHERE;
  const placement = placePopup(anchor ?? NOWHERE, { width, height, insets }, needed);
  const { side, align, maxWidth, maxHeight, offset, inset } = placement;
  const isAsWide = spotlight !== undefined && size.width <= maxWidth;

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      supportedOrientations={['portrait', 'landscape']}
      onRequestClose={onClose}
    >
      <DirectionRoot>
        <PlaceContext value={placeOf(placement, isAsWide)}>
          <View
            style={[
              styles.content,
              {
                maxWidth,
                maxHeight,
                ...(side === 'below' ? { top: offset } : { bottom: offset }),
                ...(align === 'end' ? { end: inset } : { start: inset }),
              },
              align === 'center' && { end: inset, alignItems: 'center' },
              isAsWide && { minWidth: size.width },
              anchor === null && styles.unplaced,
            ]}
          >
            <FirstFocus>{children}</FirstFocus>
          </View>
        </PlaceContext>
        {spotlight !== undefined && anchor !== null && (
          <View style={[styles.spotlight, { start, top }, size]}>{spotlight}</View>
        )}
        {cutout && anchor !== null && (
          <View
            style={[
              styles.around,
              {
                borderColor: colors.scrim,
                height: top + size.height + height,
                borderTopWidth: top,
                borderBottomWidth: height,
                borderStartWidth: start,
                borderEndWidth: width - start - size.width,
              },
            ]}
          />
        )}
        <Pressable
          role="button"
          aria-label={labels.close}
          tabIndex={-1}
          // A remote would land on it, and has a back key.
          accessible={!Platform.isTV}
          focusable={!Platform.isTV}
          onPress={onClose}
          style={[styles.outside, spotlight !== undefined && { backgroundColor: colors.scrim }]}
        />
      </DirectionRoot>
    </Modal>
  );
};

const styles = StyleSheet.create({
  // Above the spotlight, which a menu covers in a low window.
  content: { position: 'absolute', zIndex: 2, pointerEvents: 'box-none' },
  spotlight: { position: 'absolute', zIndex: 1, pointerEvents: 'none' },
  // An Apple TV gives no focus to something fully clear, also not once it shows.
  unplaced: { opacity: Platform.isTV ? 0.02 : 0 },
  // A frame around the hole. Four separate views would show seams between them.
  around: {
    position: 'absolute',
    top: 0,
    start: 0,
    end: 0,
    pointerEvents: 'none',
  },
  outside: { ...StyleSheet.absoluteFill, cursor: 'auto' },
});

export { Popup, type PopupProps };
