import { type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Choice,
  gapForRing,
  Group,
  Notice,
  radioKeys,
  Text,
  Tile,
  toggled,
  useNumber,
  useRoom,
  type Option,
} from '../base';
import { useLabels, useTheme } from '../theme';
import { inHalves } from './inHalves';

interface DoseAmount<Time extends string> {
  /** Tablets each time, in steps of a half. */
  readonly tablets: number;
  readonly times: readonly Time[];
}

interface DoseFieldProps<Time extends string> {
  readonly times: readonly Option<Time>[];
  readonly value: DoseAmount<Time>;
  readonly onChange: (value: DoseAmount<Time>) => void;
  /** The most tablets to take at once. */
  readonly max?: number;
  readonly maxPerDay: number;
}

interface HalfProps {
  readonly tablets: number;
  readonly value: number;
  readonly isTabStop: boolean;
  readonly onPress: () => void;
}

const TIME_WIDTH: number = 74;

const Half: FC<HalfProps> = ({ tablets, value, isTabStop, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const number = useNumber();
  const isOn = tablets <= value;

  return (
    <Choice
      role="radio"
      label={labels.tablets(inHalves(tablets, number), tablets)}
      checked={tablets === value}
      isTabStop={isTabStop}
      onPress={onPress}
      style={[
        styles.half,
        Number.isInteger(tablets) ? styles.second : styles.first,
        {
          backgroundColor: isOn ? colors.primary : colors.surface,
          borderColor: isOn ? colors.primary : colors.line,
        },
      ]}
    >
      {null}
    </Choice>
  );
};

const DoseField = <Time extends string>({
  times,
  value,
  onChange,
  max = 3,
  maxPerDay,
}: DoseFieldProps<Time>): ReactElement => {
  const labels = useLabels();
  const number = useNumber();
  const { room, onLayout } = useRoom();
  const perDay = value.tablets * value.times.length;
  const isTooMuch = perDay > maxPerDay;
  const amount = inHalves(perDay, number);
  const title = labels.tabletsEachTime(inHalves(value.tablets, number), value.tablets);

  const toggle = (time: Time): void => {
    const next = toggled(value.times, time);
    if (next.length > 0) onChange({ ...value, times: next });
  };

  return (
    <View onLayout={onLayout} style={styles.field}>
      <Text variant="heading">{title}</Text>
      <View {...radioKeys} role="radiogroup" aria-label={title} style={styles.tablets}>
        {Array.from({ length: max }, (_, index) => (
          <View key={index} style={styles.tablet}>
            {[index + 0.5, index + 1].map((tablets) => (
              <Half
                key={tablets}
                tablets={tablets}
                value={value.tablets}
                isTabStop={tablets === (value.tablets > 0 ? value.tablets : 0.5)}
                onPress={() => onChange({ ...value, tablets })}
              />
            ))}
          </View>
        ))}
      </View>
      <Group>
        <Group direction={room < times.length * TIME_WIDTH ? 'column' : 'row'} equal>
          {times.map((time) => (
            <Tile
              key={time.value}
              role="checkbox"
              label={time.label}
              checked={value.times.includes(time.value)}
              onPress={() => toggle(time.value)}
            />
          ))}
        </Group>
        <Notice tone={isTooMuch ? 'bad' : 'neutral'} icon={isTooMuch ? 'warn' : 'pill'}>
          {isTooMuch ? labels.doseTooHigh(amount, maxPerDay) : labels.dosePerDay(amount, maxPerDay)}
        </Notice>
      </Group>
    </View>
  );
};

const ROUND: number = 27;

const styles = StyleSheet.create({
  field: { gap: 14 },
  tablets: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tablet: { flexDirection: 'row', gap: gapForRing(3) },
  half: { width: 44, height: 54, borderWidth: 2, borderRadius: 4 },
  first: { borderTopStartRadius: ROUND, borderBottomStartRadius: ROUND },
  second: { borderTopEndRadius: ROUND, borderBottomEndRadius: ROUND },
});

export { DoseField, type DoseAmount, type DoseFieldProps };
