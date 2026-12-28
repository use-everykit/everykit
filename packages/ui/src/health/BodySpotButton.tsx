import { type FC } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';

import { Pressable, Text } from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';
import { type Pain, type PlacedPart } from './bodyShape';

interface BodySpotButtonProps {
  readonly part: PlacedPart;
  readonly name: string;
  readonly pain: Pain | undefined;
  readonly onPress: () => void;
}

const LOOKS: Readonly<Record<Pain | 'none', readonly [background: ColorName, border: ColorName]>> =
  {
    none: ['tint', 'tint'],
    mild: ['warnTint', 'warn'],
    strong: ['bad', 'bad'],
  };

const OUTER_CORNERS: Readonly<Partial<Record<PlacedPart['place'], ViewStyle>>> = {
  head: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  hand: { borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  foot: { borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
};

const SHOULDER: number = 22;
/** Feet are lower than a fingertip, and there is room below them. */
const BELOW_FOOT = { bottom: 10 } as const;

/** The body is round on the outside and square where its parts join. */
const outerCorners = ({ place, frame }: PlacedPart): ViewStyle | undefined => {
  if (place !== 'upper-arm') return OUTER_CORNERS[place];
  return frame.left === 0 ? { borderTopLeftRadius: SHOULDER } : { borderTopRightRadius: SHOULDER };
};

const BodySpotButton: FC<BodySpotButtonProps> = ({ part, name, pain, onPress }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const [background, border] = LOOKS[pain ?? 'none'];

  return (
    <Pressable
      role="button"
      aria-label={pain === undefined ? name : labels.hurts(name, labels.pains[pain])}
      onPress={onPress}
      hitSlop={part.place === 'foot' ? BELOW_FOOT : undefined}
      style={({ pressed }) => [
        styles.spot,
        part.frame,
        { borderRadius: corners.joined },
        outerCorners(part),
        { backgroundColor: colors[background], borderColor: colors[border] },
        pressed && styles.pressed,
      ]}
    >
      {pain !== undefined && (
        <Text
          variant="label"
          color={pain === 'mild' ? 'warn' : 'onBad'}
          maxFontSizeMultiplier={1.4}
        >
          {pain === 'mild' ? 1 : 2}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  spot: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  pressed: { opacity: 0.75 },
});

export { BodySpotButton, type BodySpotButtonProps };
