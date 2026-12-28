import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { CheckMark, Choice, Group, Text, toggled, usePlaceStyle, useRoom } from '../base';
import { formatTime } from '../dates';
import { Icon, type IconName } from '../icons';
import { useLocale, useTheme } from '../theme';

interface Dose {
  readonly id: string;
  readonly name: string;
  /** Such as "1 tablet, empty stomach". */
  readonly detail: string;
  /** Such as 07:30. */
  readonly time: string;
}

interface DoseGroup {
  /** Such as "Morning". */
  readonly title: string;
  readonly icon: IconName;
  readonly doses: readonly Dose[];
}

interface MedicineDayProps {
  readonly groups: readonly DoseGroup[];
  /** The ids of the doses that are taken. */
  readonly value: readonly string[];
  readonly onChange: (value: readonly string[]) => void;
}

interface DoseRowProps {
  readonly dose: Dose;
  readonly checked: boolean;
  readonly isNarrow: boolean;
  readonly onPress: () => void;
}

const STACK_BELOW: number = 240;

const DoseRow: FC<DoseRowProps> = ({ dose, checked, isNarrow, onPress }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();
  const time = formatTime(dose.time, locale);
  const color = checked ? 'onTint' : 'ink';
  const timeText = <Text color={color}>{time}</Text>;

  return (
    <Choice
      role="checkbox"
      label={`${dose.name}, ${dose.detail}, ${time}`}
      checked={checked}
      onPress={onPress}
      style={[styles.dose, place, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <CheckMark checked={checked} />
      <View style={styles.text}>
        <Text color={color}>{dose.name}</Text>
        <Text variant="small" color={checked ? 'onTint' : 'muted'}>
          {dose.detail}
        </Text>
        {isNarrow && timeText}
      </View>
      {!isNarrow && timeText}
    </Choice>
  );
};

const MedicineDay: FC<MedicineDayProps> = ({ groups, value, onChange }) => {
  const { room, onLayout } = useRoom();

  return (
    <View onLayout={onLayout} style={styles.day}>
      {groups.map(({ title, icon, doses }) => (
        <View key={title} role="group" aria-label={title} style={styles.part}>
          <View style={styles.header}>
            <Icon name={icon} />
            <Text weight="semibold" style={styles.text}>
              {title}
            </Text>
          </View>
          <Group>
            {doses.map((dose) => (
              <DoseRow
                key={dose.id}
                dose={dose}
                checked={value.includes(dose.id)}
                isNarrow={room < STACK_BELOW}
                onPress={() => onChange(toggled(value, dose.id))}
              />
            ))}
          </Group>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  day: { gap: 20 },
  part: { gap: 9 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dose: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1 },
});

export { MedicineDay, type Dose, type DoseGroup, type MedicineDayProps };
