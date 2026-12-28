import { memo, type FC } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Text } from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';

type AvatarSize = 'small' | 'medium' | 'large';
type AvatarVariant = 'primary' | 'secondary' | 'accent';
type AvatarStatus = 'online' | 'away';

interface AvatarProps {
  readonly name: string;
  /** The initials show without one. */
  readonly source?: ImageSourcePropType | undefined;
  /** A number is a width in points. */
  readonly size?: AvatarSize | number;
  /** The colors behind the initials. */
  readonly variant?: AvatarVariant;
  readonly status?: AvatarStatus;
}

const SIDES: Readonly<Record<AvatarSize, number>> = { small: 32, medium: 44, large: 72 };

const LOOKS = {
  primary: { background: 'primary', foreground: 'onPrimary' },
  secondary: { background: 'tint', foreground: 'onTint' },
  accent: { background: 'accent', foreground: 'onAccent' },
} as const satisfies Record<AvatarVariant, Record<'background' | 'foreground', ColorName>>;

const STATUS_COLORS = { online: 'good', away: 'warn' } as const satisfies Record<
  AvatarStatus,
  ColorName
>;

const ARABIC: RegExp = /\p{Script=Arabic}/u;

/** Many Arabic letters end in a tail, which would run into the dot of the status. */
const letterSize = (letters: string): number => (ARABIC.test(letters) ? 0.31 : 0.36);

const initials = (name: string): string => {
  const words = name.trim().split(/\s+/);
  const letters = [words[0], words.length > 1 ? words.at(-1) : undefined].map(
    (word = '') => Array.from(word)[0] ?? '',
  );
  // A zero-width non-joiner keeps two Arabic initials from joining.
  return letters.join(letters.every((letter) => ARABIC.test(letter)) ? '\u200c' : '').toUpperCase();
};

const Avatar: FC<AvatarProps> = ({
  name,
  source,
  size = 'medium',
  variant = 'secondary',
  status,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const side = typeof size === 'number' ? size : SIDES[size];
  const circle = { width: side, height: side, borderRadius: side / 2 };
  const dot = side * 0.3 + 6;
  const letters = initials(name);
  const { background, foreground } = LOOKS[variant];

  return (
    <View
      accessible
      role="img"
      aria-label={status === undefined ? name : `${name}, ${labels[status]}`}
      style={[styles.circle, circle, { backgroundColor: colors[background] }]}
    >
      {source === undefined ? (
        <Text
          weight="semibold"
          color={foreground}
          allowFontScaling={false}
          aria-hidden
          style={{ fontSize: side * letterSize(letters), lineHeight: side * 0.5 }}
        >
          {letters}
        </Text>
      ) : (
        <Image source={source} style={circle} />
      )}
      {status !== undefined && (
        <View
          style={[
            styles.dot,
            {
              width: dot,
              height: dot,
              borderRadius: dot / 2,
              borderColor: colors.canvas,
              backgroundColor: colors[STATUS_COLORS[status]],
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', bottom: -3, end: -3, borderWidth: 3 },
});

const MemoAvatar = memo(Avatar);

export {
  initials,
  MemoAvatar as Avatar,
  SIDES,
  type AvatarProps,
  type AvatarSize,
  type AvatarStatus,
  type AvatarVariant,
};
