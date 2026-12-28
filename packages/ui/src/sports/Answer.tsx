import { type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, toneColors, usePlaceStyle, useRoom, type Option, type Tone } from '../base';
import { Card } from '../content';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface AnswerReply {
  readonly icon: IconName;
  readonly title: string;
  readonly detail?: string;
  readonly tone?: Tone;
}

interface AnswerOption<Value extends string> extends Option<Value> {
  /** Takes the place of the question once this is the answer. */
  readonly reply: AnswerReply;
}

interface AnswerProps<Value extends string> {
  readonly question: string;
  readonly options: readonly AnswerOption<Value>[];
  readonly value: Value | undefined;
  /** Without a value when the answer is taken back. */
  readonly onChange: (value: Value | undefined) => void;
  /** Highlighted as the preferred answer. */
  readonly suggested?: Value;
  /** For a quiz, where an answer cannot be taken back. */
  readonly final?: boolean;
}

const MAX_IN_A_ROW: number = 3;
const OPTION_WIDTH: number = 90;
const ROOM_FOR_UNDO: number = 270;

const Reply: FC<AnswerReply> = ({ icon, title, detail, tone = 'neutral' }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const { background, foreground } = toneColors[tone];

  return (
    <View
      accessible
      role="status"
      style={[styles.reply, place, { backgroundColor: colors[background] }]}
    >
      <Icon name={icon} color={foreground} />
      <View style={styles.text}>
        <Text weight="semibold" color={foreground}>
          {title}
        </Text>
        {detail !== undefined && (
          <Text variant="small" color={foreground}>
            {detail}
          </Text>
        )}
      </View>
    </View>
  );
};

const Answer = <Value extends string>({
  question,
  options,
  value,
  onChange,
  suggested,
  final = false,
}: AnswerProps<Value>): ReactElement => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const answer = options.find((option) => option.value === value);
  const isRow = options.length <= MAX_IN_A_ROW && room >= options.length * OPTION_WIDTH;
  const hasRoomForUndo = room >= ROOM_FOR_UNDO;

  return (
    <View onLayout={onLayout}>
      {answer === undefined ? (
        <Group>
          <Card style={styles.question}>
            <Text weight="semibold">{question}</Text>
          </Card>
          <Group direction={isRow ? 'row' : 'column'} equal>
            {options.map((option) => (
              <Button
                key={option.value}
                variant={option.value === suggested ? 'primary' : 'secondary'}
                onPress={() => onChange(option.value)}
                {...(option.icon !== undefined && { icon: option.icon })}
              >
                {option.label}
              </Button>
            ))}
          </Group>
        </Group>
      ) : (
        <Group direction={hasRoomForUndo ? 'row' : 'column'}>
          <View key="reply" style={hasRoomForUndo && styles.fill}>
            <Reply {...answer.reply} />
          </View>
          {!final && (
            <Button variant="secondary" onPress={() => onChange(undefined)}>
              {labels.undo}
            </Button>
          )}
        </Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  question: { minHeight: 62, justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 11 },
  fill: { flex: 1 },
  reply: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  text: { flex: 1 },
});

export { Answer, type AnswerOption, type AnswerProps, type AnswerReply };
