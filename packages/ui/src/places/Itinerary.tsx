import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useRoom } from '../base';
import { formatTime } from '../dates';
import { useFontScale, useLocale, useTheme } from '../theme';
import { LegRow, type ItineraryLeg } from './LegRow';
import { timeColumn } from './timeColumn';

interface ItineraryStop {
  readonly id: string;
  readonly time: string;
  readonly name: string;
  /** What happens between this stop and the next one. */
  readonly legs?: readonly ItineraryLeg[];
}

interface ItineraryProps {
  readonly stops: readonly ItineraryStop[];
}

const STACK_BELOW: number = 230;

const Itinerary: FC<ItineraryProps> = ({ stops }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const fontScale = useFontScale();
  const { room, onLayout } = useRoom();

  const isNarrow = room < STACK_BELOW;
  const times = stops.map((stop) => formatTime(stop.time, locale));
  const timeWidth = isNarrow ? 0 : timeColumn(times, fontScale);

  return (
    <View onLayout={onLayout}>
      {stops.map(({ id, name, legs = [] }, index) => (
        <View key={id}>
          <View accessible role="group" aria-label={`${times[index]}, ${name}`} style={styles.stop}>
            {!isNarrow && (
              <Text weight="semibold" style={{ width: timeWidth }}>
                {times[index]}
              </Text>
            )}
            <View style={[styles.ring, { borderColor: colors.primary }]} />
            <View style={styles.name}>
              {isNarrow && <Text>{times[index]}</Text>}
              <Text weight="semibold">{name}</Text>
            </View>
          </View>
          {legs.map((leg, position) => (
            <LegRow key={position} leg={leg} indent={timeWidth} />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  stop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  ring: { width: 18, height: 18, borderRadius: 9, borderWidth: 4 },
  name: { flex: 1 },
});

export { Itinerary, type ItineraryProps, type ItineraryStop };
