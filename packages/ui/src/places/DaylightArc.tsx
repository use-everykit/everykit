import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { Text } from '../base';
import { SliderTrack } from '../choices';
import { Card } from '../content';
import { DAY, formatTime, HOUR, toMinutes, toTime } from '../dates';
import { Icon } from '../icons';
import { useIsRtl, useLabels, useLocale, useTheme } from '../theme';
import { daylightPath, lightAt, SUN_BOX, sunPath, sunPoint } from './sunPath';

interface DaylightArcProps {
  readonly sunrise: string;
  readonly sunset: string;
  /** The time that the sun is drawn at. */
  readonly value: string;
  readonly onChange: (value: string) => void;
}

/** Room for the sun at the two ends of the night. */
const MARGIN: number = 14;
const LARGEST_HEIGHT: number = 240;
const STEP: number = 5;
const SCALE = { min: 0, max: DAY - STEP, step: STEP } as const;

const DaylightArc: FC<DaylightArcProps> = ({ sunrise, sunset, value, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const [room, setRoom] = useState<number>(0);
  // With more room the day gets longer and the sun keeps its size.
  const whole = Math.max(SUN_BOX.width + 2 * MARGIN, (room * SUN_BOX.height) / LARGEST_HEIGHT);
  const width = whole - 2 * MARGIN;
  const isMirrored = useIsRtl();

  const [now, rises, sets] = [toMinutes(value), toMinutes(sunrise), toMinutes(sunset)];
  const { isUp, left } = lightAt(now, rises, sets);
  const span = [Math.floor(left / HOUR), left % HOUR] as const;
  const time = formatTime(value, locale);
  const text = labels.joined([
    time,
    isUp ? labels.lightLeft(...span) : labels.untilSunrise(...span),
  ]);
  const sun = sunPoint(now, rises, sets, width);

  return (
    <Card>
      <Text variant="heading">{text}</Text>
      <View onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)}>
        <Svg
          width="100%"
          viewBox={`${-MARGIN} 0 ${whole} ${SUN_BOX.height}`}
          style={{ aspectRatio: whole / SUN_BOX.height }}
        >
          <G transform={isMirrored ? `translate(${width} 0) scale(-1 1)` : undefined}>
            <Path
              d={sunPath(0, DAY, rises, sets, width)}
              fill="none"
              stroke={colors.line}
              strokeWidth={2}
            />
            <Path
              d={daylightPath(rises, sets, width)}
              fill="none"
              stroke={colors.primary}
              strokeWidth={5}
              strokeLinecap="round"
            />
            <Path
              d={`M0 ${SUN_BOX.ground}h${width}`}
              stroke={colors.line}
              strokeWidth={2}
              strokeDasharray="2 5"
            />
            <Circle
              cx={sun.x}
              cy={sun.y}
              r={11}
              fill={isUp ? colors.accent : colors.surface}
              stroke={colors.ink}
              strokeWidth={2.5}
            />
          </G>
        </Svg>
      </View>
      <View style={styles.ends}>
        <View style={styles.end}>
          <Icon name="sunrise" label={labels.sunrise} />
          <Text>{formatTime(sunrise, locale)}</Text>
        </View>
        <View style={styles.end}>
          <Icon name="sunset" label={labels.sunset} />
          <Text>{formatTime(sunset, locale)}</Text>
        </View>
      </View>
      <SliderTrack
        label={labels.timeOfDay}
        value={now}
        text={text}
        scale={SCALE}
        onChange={(minutes) => onChange(toTime(minutes))}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  ends: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 4,
    columnGap: 16,
  },
  end: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});

export { DaylightArc, type DaylightArcProps };
