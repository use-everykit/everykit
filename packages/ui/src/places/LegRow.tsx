import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';

import { RING_ROOM, Text } from '../base';
import { Tag, Tappable } from '../content';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface ItineraryLeg {
  readonly icon: IconName;
  /** What to get on, such as "Tram 22". Leave it out for a walk or a wait. */
  readonly line?: string;
  /** Such as "5 stops", "Walk 4 minutes" or "3 minutes late". */
  readonly text: string;
  readonly isLate?: boolean;
  /** The stops on the way, which open with a press. */
  readonly via?: readonly string[];
}

interface LegRowProps {
  readonly leg: ItineraryLeg;
  /** The width of the times before the rail. */
  readonly indent: number;
}

const DOT: number = 5;
const DOT_STEP: number = 11;

const Rail: FC<{ readonly isRide: boolean; readonly isLate: boolean }> = ({ isRide, isLate }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.rail}>
      {isRide ? (
        <View style={[styles.ride, { backgroundColor: isLate ? colors.warn : colors.primary }]} />
      ) : (
        <Svg width={DOT + 1} height="100%" style={styles.walk}>
          <Line
            x1={(DOT + 1) / 2}
            x2={(DOT + 1) / 2}
            y1={DOT}
            y2="100%"
            stroke={colors.line}
            strokeWidth={DOT}
            strokeLinecap="round"
            strokeDasharray={`0.1 ${DOT_STEP}`}
          />
        </Svg>
      )}
    </View>
  );
};

const LegRow: FC<LegRowProps> = ({ leg, indent }) => {
  const labels = useLabels();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { icon, line, text, isLate = false, via } = leg;

  return (
    <View style={styles.leg}>
      {indent > 0 && <View style={{ width: indent }} />}
      <Rail isRide={line !== undefined} isLate={isLate} />
      <View style={styles.main}>
        <Tappable
          {...(via !== undefined && { expanded: isOpen })}
          onPress={via && ((): void => setIsOpen(!isOpen))}
          style={[
            styles.text,
            line !== undefined && styles.wrapping,
            via !== undefined && styles.pressable,
          ]}
        >
          {line === undefined ? (
            <Icon name={icon} size={19} />
          ) : (
            <Tag icon={icon} tone={isLate ? 'warn' : 'neutral'}>
              {line}
            </Tag>
          )}
          <Text style={styles.words}>{text}</Text>
          {via !== undefined && <Icon name={isOpen ? 'up' : 'down'} size={19} />}
        </Tappable>
        {isOpen && via !== undefined && (
          <Text variant="small" color="muted">
            {labels.joined(via)}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  leg: { flexDirection: 'row', gap: 14 },
  rail: { width: 18, alignItems: 'center', paddingVertical: 3 },
  ride: { width: 10, flex: 1, borderRadius: 5 },
  // Out of the flow, as the browser would give it a height of its own.
  walk: { position: 'absolute', top: 3, bottom: 3 },
  main: { flex: 1, gap: 6, paddingVertical: 14 },
  text: { flexDirection: 'row', alignItems: 'center', rowGap: 4, columnGap: 10 },
  wrapping: { flexWrap: 'wrap', alignContent: 'center' },
  pressable: { ...RING_ROOM, marginEnd: 0, minHeight: 44 },
  words: { flexShrink: 1 },
});

export { LegRow, type ItineraryLeg, type LegRowProps };
