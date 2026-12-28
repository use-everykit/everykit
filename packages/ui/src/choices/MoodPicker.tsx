import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Choice, Group, radioKeys, Text, usePlaceStyle, useStableHandler } from '../base';
import { useLabels, useTheme } from '../theme';

type Mood = 1 | 2 | 3 | 4 | 5;

interface MoodPickerProps {
  readonly label: string;
  /** From 1 for rough to 5 for great. */
  readonly value: Mood | undefined;
  readonly onChange: (value: Mood) => void;
}

interface FaceProps {
  readonly mood: Mood;
  readonly label: string;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (mood: Mood) => void;
}

const MOODS: readonly Mood[] = [1, 2, 3, 4, 5];

/** How far the mouth bends down or up. */
const BENDS: Readonly<Record<Mood, number>> = { 1: -7, 2: -3.5, 3: 0, 4: 4, 5: 8 };

const Face: FC<FaceProps> = ({ mood, label, checked, isTabStop, onPick }) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * 1.4);
  const side = checked ? 48 : 38;
  const bend = BENDS[mood];

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(mood)}
      style={[
        styles.face,
        place,
        { backgroundColor: checked ? colors.accent : colors.surface },
        checked && styles.checked,
      ]}
    >
      <Svg
        width={side}
        height={side}
        viewBox="0 0 40 40"
        fill="none"
        stroke={checked ? colors.onAccent : colors.ink}
        strokeWidth={2.4}
        strokeLinecap="round"
      >
        <Circle cx={20} cy={20} r={16} />
        <Path d={`M14.5 15.5v1.5M25.5 15.5v1.5M13 ${25.5 - bend / 4}q7 ${bend} 14 0`} />
      </Svg>
    </Choice>
  );
};

const MemoFace = memo(Face);

const MoodPicker: FC<MoodPickerProps> = ({ label, value, onChange }) => {
  const labels = useLabels();
  const pick = useStableHandler(onChange);

  return (
    <View style={styles.picker}>
      <Group {...radioKeys} direction="row" equal role="radiogroup" aria-label={label}>
        {MOODS.map((mood) => (
          <MemoFace
            key={mood}
            mood={mood}
            label={labels.moods[mood - 1] ?? ''}
            checked={mood === value}
            isTabStop={mood === (value ?? 1)}
            onPick={pick}
          />
        ))}
      </Group>
      {value !== undefined && (
        <Text weight="semibold" role="status">
          {labels.moods[value - 1]}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  picker: { gap: 10 },
  face: { height: 66, alignItems: 'center', justifyContent: 'center' },
  checked: { flex: 1.5 },
});

export { MoodPicker, type Mood, type MoodPickerProps };
