import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { useNumber } from '../base';
import { linePath, pointAt, type Domain } from '../charts';
import { Icon } from '../icons';
import { useIsRtl, useLabels, useTheme } from '../theme';
import { DialNumber } from './DialNumber';
import { WatchText } from './WatchText';

interface WatchHeartRateProps {
  /** Beats per minute. */
  readonly rate: number;
  /** The rates before it, from the oldest to the newest. */
  readonly history: readonly number[];
  /** Such as "Since this morning". */
  readonly detail?: string;
}

const BOX = { width: 150, height: 44 } as const;
/** Room for the end of the line and the dot on it. */
const MARGIN: number = 6;
const VIEW = { width: BOX.width + 2 * MARGIN, height: BOX.height + 2 * MARGIN } as const;

const RateLine: FC<{ readonly rates: readonly number[]; readonly domain: Domain }> = ({
  rates,
  domain,
}) => {
  const { colors } = useTheme();
  const isMirrored = useIsRtl();
  const points = rates.map((rate, index) => pointAt(index, rate, rates.length, domain, BOX));
  const last = points.at(-1);

  return (
    <Svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} style={styles.line}>
      <G
        transform={
          isMirrored
            ? `translate(${VIEW.width - MARGIN} ${MARGIN}) scale(-1 1)`
            : `translate(${MARGIN} ${MARGIN})`
        }
      >
        <Path
          d={linePath(points)}
          fill="none"
          stroke={colors.primary}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {last !== undefined && <Circle cx={last.x} cy={last.y} r={5} fill={colors.ink} />}
      </G>
    </Svg>
  );
};

/** Goes inside a `WatchScreen`. */
const WatchHeartRate: FC<WatchHeartRateProps> = ({ rate, history, detail }) => {
  const labels = useLabels();
  const number = useNumber();
  const rates = [...history, rate];
  const domain: Domain = { low: Math.min(...rates), high: Math.max(...rates) };
  const range = labels.range(number(domain.low), number(domain.high));

  return (
    <View
      accessible
      role="img"
      aria-label={labels.joined([
        labels.beatsPerMinute(rate),
        ...(detail === undefined ? [] : [detail]),
        range,
      ])}
      style={styles.heart}
    >
      <View style={styles.now}>
        <Icon name="heartbeat" size={26} color="primary" />
        <DialNumber>{number(rate)}</DialNumber>
        <WatchText variant="small" color="muted">
          {labels.beats}
        </WatchText>
      </View>
      <RateLine rates={rates} domain={domain} />
      <View>
        <WatchText variant="small" style={styles.words}>
          {range}
        </WatchText>
        {detail !== undefined && (
          <WatchText variant="small" color="muted" style={styles.words}>
            {detail}
          </WatchText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heart: { alignItems: 'center', gap: 4 },
  now: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  line: { width: '100%', aspectRatio: VIEW.width / VIEW.height },
  words: { textAlign: 'center' },
});

const MemoWatchHeartRate = memo(WatchHeartRate);

export { MemoWatchHeartRate as WatchHeartRate, type WatchHeartRateProps };
