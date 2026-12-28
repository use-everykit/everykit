import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNumber } from '../base';
import { useLabels, useTheme } from '../theme';
import { DialNumber } from './DialNumber';

interface HeartRate {
  /** Beats per minute. */
  readonly rate: number;
  /** How hard the heart works, from 1 to 5. */
  readonly zone: number;
}

const ZONES: readonly number[] = [1, 2, 3, 4, 5];

const HeartZones: FC<HeartRate> = ({ rate, zone }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const number = useNumber();

  return (
    <View
      accessible
      role="img"
      aria-label={labels.joined([
        labels.beatsPerMinute(rate),
        labels.heartZone(zone, ZONES.length),
      ])}
      style={styles.zones}
    >
      {ZONES.map((each) =>
        each === zone ? (
          <View
            key={each}
            style={[styles.now, { borderRadius: corners.joined, backgroundColor: colors.primary }]}
          >
            <DialNumber color="onPrimary" style={styles.rate}>
              {number(rate)}
            </DialNumber>
          </View>
        ) : (
          <View
            key={each}
            style={[
              styles.zone,
              { borderRadius: corners.joined, backgroundColor: colors.line },
              each === 1 && styles.first,
              each === ZONES.length && styles.last,
            ]}
          />
        ),
      )}
    </View>
  );
};

const END: number = 7;

const styles = StyleSheet.create({
  zones: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 3 },
  zone: { flex: 1, height: 12 },
  now: { flex: 2, minWidth: 40, minHeight: 24, alignItems: 'center', justifyContent: 'center' },
  rate: { fontSize: 16, lineHeight: 20, letterSpacing: 0 },
  first: { borderStartStartRadius: END, borderEndStartRadius: END },
  last: { borderStartEndRadius: END, borderEndEndRadius: END },
});

export { HeartZones, type HeartRate };
