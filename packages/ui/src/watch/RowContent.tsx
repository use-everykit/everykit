import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { type ColorName } from '../theme';
import { WatchText } from './WatchText';

interface RowContentProps {
  /** Before the text, such as an icon. */
  readonly start?: ReactNode;
  readonly title: string;
  readonly detail?: string | undefined;
  /** Goes below the text when there is no room beside it. */
  readonly value?: string | undefined;
  readonly color?: ColorName;
  readonly isStruck?: boolean;
  /** After the text, such as a switch. */
  readonly end?: ReactNode;
}

/** What rows, choices and toggles have in common. */
const RowContent: FC<RowContentProps> = ({
  start,
  title,
  detail,
  value,
  color = 'ink',
  isStruck = false,
  end,
}) => (
  <>
    {start}
    <View style={styles.words}>
      <View style={styles.text}>
        <WatchText color={color} style={isStruck && styles.struck}>
          {title}
        </WatchText>
        {detail !== undefined && (
          <WatchText variant="small" color={color === 'onTint' ? 'onTint' : 'muted'}>
            {detail}
          </WatchText>
        )}
      </View>
      {value !== undefined && (
        <WatchText weight="semibold" color={color}>
          {value}
        </WatchText>
      )}
    </View>
    {end}
  </>
);

const styles = StyleSheet.create({
  words: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 10,
  },
  text: { maxWidth: '100%' },
  struck: { textDecorationLine: 'line-through' },
});

export { RowContent, type RowContentProps };
