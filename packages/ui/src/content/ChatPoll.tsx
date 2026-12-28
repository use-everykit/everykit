import { type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, Group, radioKeys, tabStop, Text, usePlaceStyle, type Option } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Card } from './Card';

interface PollOption<Value extends string> extends Option<Value> {
  /** All votes for it, including the current user's. */
  readonly votes: number;
}

interface ChatPollProps<Value extends string> {
  readonly question: string;
  readonly options: readonly PollOption<Value>[];
  /** Such as "ends tonight". */
  readonly note?: string;
  readonly value: Value | undefined;
  /** Runs with undefined when the vote is taken back. */
  readonly onChange: (value: Value | undefined) => void;
}

interface RowProps {
  readonly option: PollOption<string>;
  readonly share: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPress: () => void;
}

const Row: FC<RowProps> = ({ option, share, checked, isTabStop, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <Choice
      role="radio"
      label={`${option.label}, ${labels.votes(option.votes)}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={onPress}
      style={[styles.row, place, { backgroundColor: colors.surface }]}
    >
      <View style={[StyleSheet.absoluteFill, styles.shares]}>
        <View style={[styles.share, { flex: share, backgroundColor: colors.tint }]} />
        <View style={{ flex: 1 - share }} />
      </View>
      {checked && (
        <View
          style={[StyleSheet.absoluteFill, styles.outline, place, { borderColor: colors.primary }]}
        />
      )}
      <View style={styles.content}>
        <Text weight={checked ? 'semibold' : 'regular'} style={styles.label}>
          {option.label}
        </Text>
        {checked && <Icon name="check" size={19} />}
        <Text weight="semibold">{option.votes}</Text>
      </View>
    </Choice>
  );
};

const ChatPoll = <Value extends string>({
  question,
  options,
  note,
  value,
  onChange,
}: ChatPollProps<Value>): ReactElement => {
  const labels = useLabels();
  const total = options.reduce((sum, { votes }) => sum + votes, 0);
  const votes = labels.votes(total);
  const stop = tabStop(options, value);

  return (
    <Group {...radioKeys} role="radiogroup" aria-label={question}>
      <Card style={styles.header}>
        <Text variant="heading">{question}</Text>
        <Text variant="small" color="muted">
          {note === undefined ? votes : labels.joined([votes, note])}
        </Text>
      </Card>
      {options.map((option) => (
        <Row
          key={option.value}
          option={option}
          share={total === 0 ? 0 : option.votes / total}
          checked={option.value === value}
          isTabStop={option.value === stop}
          onPress={() => onChange(option.value === value ? undefined : option.value)}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  header: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  row: {
    minHeight: 62,
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  shares: { flexDirection: 'row' },
  share: { borderTopEndRadius: 8, borderBottomEndRadius: 8 },
  outline: { borderWidth: 2.5 },
  content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { flex: 1 },
});

export { ChatPoll, type ChatPollProps, type PollOption };
