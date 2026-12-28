import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { formatDay, Text } from '../base';
import { useLabels, useLocale } from '../theme';
import { addMonths, monthOf } from './day';

interface MonthHeaderProps {
  /** Such as `2027-02`. */
  readonly month: string;
  readonly onChange: (month: string) => void;
  readonly min?: string | undefined;
  readonly max?: string | undefined;
}

const MonthHeader: FC<MonthHeaderProps> = ({ month, onChange, min, max }) => {
  const labels = useLabels();
  const locale = useLocale();
  const first = `${month}-01`;
  const move = (count: number): void => onChange(monthOf(addMonths(first, count)));

  return (
    <View style={styles.header}>
      <IconButton
        icon="back"
        label={labels.previousMonth}
        size="small"
        disabled={min !== undefined && month <= monthOf(min)}
        onPress={() => move(-1)}
      />
      <Text variant="heading" aria-live="polite" style={styles.name}>
        {formatDay(first, locale, { month: 'long', year: 'numeric' })}
      </Text>
      <IconButton
        icon="next"
        label={labels.nextMonth}
        size="small"
        disabled={max !== undefined && month >= monthOf(max)}
        onPress={() => move(1)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flex: 1, textAlign: 'center' },
});

export { MonthHeader, type MonthHeaderProps };
