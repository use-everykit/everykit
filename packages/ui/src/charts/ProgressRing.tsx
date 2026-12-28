import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { numberFormatter, Text } from '../base';
import { useFontScale, useLocale } from '../theme';
import { Ring } from './Ring';

interface ProgressRingProps {
  readonly label: string;
  /** From 0 to 1. */
  readonly value: number;
  /** Written in the middle. The percentage when left out. */
  readonly children?: string;
  /** In points at the default text size. */
  readonly size?: number;
}

/** The size at which a percentage fits in the middle at the default text size. */
const VIEW: number = 78;
const THICKNESS: number = 9;

/** The ring grows with the text up to here. */
const LARGEST_SCALE: number = 1.6;

const ProgressRing: FC<ProgressRingProps> = ({ label, value, children, size = VIEW }) => {
  const locale = useLocale();
  const fontScale = useFontScale();
  const side = size * Math.min(LARGEST_SCALE, Math.max(1, fontScale));
  const share = Math.min(1, Math.max(0, value));
  const text = children ?? numberFormatter(locale, { style: 'percent' }).format(share);

  return (
    <View
      accessible
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(share * 100)}
      aria-valuetext={text}
      style={[styles.ring, { width: side, height: side }]}
    >
      <Svg viewBox={`0 0 ${VIEW} ${VIEW}`} style={StyleSheet.absoluteFill}>
        <Ring
          center={VIEW / 2}
          radius={(VIEW - THICKNESS) / 2}
          thickness={THICKNESS}
          share={share}
          color="primary"
          track="tint"
        />
      </Svg>
      <Text weight="semibold" maxFontSizeMultiplier={LARGEST_SCALE} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ring: { alignItems: 'center', justifyContent: 'center' },
});

const MemoProgressRing = memo(ProgressRing);

export { MemoProgressRing as ProgressRing, type ProgressRingProps };
