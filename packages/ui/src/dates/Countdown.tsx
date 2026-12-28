import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber, useRoomForWords } from '../base';
import { useToday } from './clock';
import { daysBetween } from './day';

interface CountdownProps {
  /** An ISO day such as `2027-01-31`. */
  readonly to: string;
  /** What comes after the number, such as "days until the night ferry". */
  readonly label: (days: number) => string;
  readonly detail?: string;
  readonly today?: string;
  readonly children?: ReactNode;
}

const Countdown: FC<CountdownProps> = ({ to, label, detail, today: givenToday, children }) => {
  const words = useRoomForWords(170);
  const number = useNumber();
  const today = useToday(givenToday);
  if (today === undefined) return <View style={styles.waiting} />;
  const days = Math.max(0, daysBetween(today, to));

  return (
    <View style={styles.countdown}>
      <Text
        weight="semibold"
        color="primary"
        maxFontSizeMultiplier={1.2}
        aria-hidden
        style={styles.number}
      >
        {days}
      </Text>
      <View style={[styles.text, words]}>
        <Text variant="heading" aria-label={`${number(days)} ${label(days)}`}>
          {label(days)}
        </Text>
        {detail !== undefined && <Text>{detail}</Text>}
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  countdown: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 18,
    rowGap: 8,
  },
  number: { fontSize: 112, lineHeight: 112, letterSpacing: -3.4 },
  text: { gap: 6 },
  waiting: { minHeight: 112 },
});

export { Countdown, type CountdownProps };
