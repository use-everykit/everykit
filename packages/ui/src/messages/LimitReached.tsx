import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '../icons';
import { useLabels, useTheme, type ColorName } from '../theme';
import { type MessageAction } from './action';
import { MessagePage } from './MessagePage';

interface LimitReachedProps {
  /** What is counted, such as `book` for notebooks. */
  readonly icon: IconName;
  /** How many are free. Works best up to five. */
  readonly limit: number;
  readonly title: string;
  readonly text?: string;
  readonly action: MessageAction;
  /** A way to go on without paying. */
  readonly secondAction?: MessageAction;
}

const LOOKS: readonly (readonly [ColorName, ColorName])[] = [
  ['tint', 'onTint'],
  ['accent', 'onAccent'],
  ['primary', 'onPrimary'],
];

const LimitReached: FC<LimitReachedProps> = ({ icon, limit, ...pageProps }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <MessagePage
      {...pageProps}
      top={
        <View accessible role="img" aria-label={labels.usedOf(limit, limit)} style={styles.slots}>
          {Array.from({ length: limit }, (_, slot) => {
            const [background, foreground] = LOOKS[slot % LOOKS.length] ?? ['tint', 'onTint'];
            return (
              <View key={slot} style={[styles.slot, { backgroundColor: colors[background] }]}>
                <Icon name={icon} color={foreground} />
              </View>
            );
          })}
          <View style={[styles.slot, styles.locked, { borderColor: colors.line }]}>
            <Icon name="lock" color="muted" />
          </View>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  slots: { flexDirection: 'row', gap: 10 },
  slot: {
    flex: 1,
    minHeight: 92,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  locked: { borderWidth: 2, borderStyle: 'dashed' },
});

export { LimitReached, type LimitReachedProps };
