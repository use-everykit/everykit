import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useRoom } from '../base';
import { formatTime, HOUR } from '../dates';
import { Icon } from '../icons';
import { useIsRtl, useLabels, useLocale, useTheme } from '../theme';

interface FlightEnd {
  /** The three letters of the airport. */
  readonly code: string;
  readonly city: string;
  /** On the clock of that city. */
  readonly time: string;
}

interface FlightRouteProps {
  readonly from: FlightEnd;
  readonly to: FlightEnd;
  readonly minutes: number;
}

const STACK_BELOW: number = 220;

const FlightRoute: FC<FlightRouteProps> = ({ from, to, minutes }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const isMirrored = useIsRtl();
  const { room, onLayout } = useRoom();

  const isNarrow = room < STACK_BELOW;
  const codeSize = isNarrow ? 'title' : 'display';
  const departs = formatTime(from.time, locale);
  const arrives = formatTime(to.time, locale);
  const length = labels.durationOf(Math.floor(minutes / HOUR), minutes % HOUR);
  const line = <View style={[styles.line, { backgroundColor: colors.onPrimary }]} />;

  return (
    <View
      accessible
      role="group"
      aria-label={`${labels.fromTo(from.city, to.city)}, ${labels.range(departs, arrives)}, ${length}`}
      onLayout={onLayout}
    >
      <View style={[styles.codes, isNarrow && styles.close]}>
        <Text variant={codeSize} color="onPrimary" role="none">
          {from.code}
        </Text>
        <View style={styles.way}>
          {line}
          <View style={{ transform: [{ rotate: isMirrored ? '-135deg' : '45deg' }] }}>
            <Icon name="plane" color="onPrimary" />
          </View>
          {line}
        </View>
        <Text variant={codeSize} color="onPrimary" role="none">
          {to.code}
        </Text>
      </View>
      {isNarrow ? (
        <View>
          <Text color="onPrimary">{labels.joined([from.city, departs])}</Text>
          <Text color="onPrimary">{labels.joined([to.city, arrives])}</Text>
          <Text color="onPrimary">{length}</Text>
        </View>
      ) : (
        <View style={styles.ends}>
          <Text color="onPrimary" style={styles.end}>{`${from.city}\n${departs}`}</Text>
          <Text color="onPrimary" style={styles.length}>
            {length}
          </Text>
          <Text color="onPrimary" style={[styles.end, styles.arrival]}>
            {`${to.city}\n${arrives}`}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  codes: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  close: { gap: 8 },
  way: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  line: { flex: 1, height: 3, borderRadius: 2 },
  ends: { flexDirection: 'row', gap: 10 },
  end: { flex: 1, textAlign: 'start' },
  arrival: { textAlign: 'end' },
  length: { textAlign: 'center' },
});

export { FlightRoute, type FlightEnd, type FlightRouteProps };
