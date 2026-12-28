import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, dateFormatter, Segments, Text, useLocale, type Option } from '@everykit/ui';

type Form = 'short' | 'long' | 'month';

const FORMS: readonly Option<Form>[] = [
  { value: 'short', label: 'Short' },
  { value: 'long', label: 'Long' },
  { value: 'month', label: 'Month' },
];

const OPTIONS: Readonly<Record<Form, Intl.DateTimeFormatOptions>> = {
  short: { day: 'numeric', month: 'short' },
  long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  month: { month: 'long', year: 'numeric' },
};

const FIRST_FROST: Date = new Date(2027, 9, 23);

const DateFormatterExample: FC = () => {
  const [form, setForm] = useState<Form>('long');
  const date = dateFormatter(useLocale(), OPTIONS[form]);

  return (
    <View style={styles.example}>
      <Segments label="Form of the date" options={FORMS} value={form} onChange={setForm} />
      <Card>
        <Text color="muted">First frost</Text>
        <Text variant="heading">{date.format(FIRST_FROST)}</Text>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { DateFormatterExample };
