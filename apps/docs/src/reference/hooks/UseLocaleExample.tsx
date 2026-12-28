import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Card,
  dateFormatter,
  EverykitProvider,
  Segments,
  Text,
  useLocale,
  type Option,
} from '@everykit/ui';

type Locale = 'en-US' | 'de' | 'fr';

const LOCALES: readonly Option<Locale>[] = [
  { value: 'en-US', label: 'English' },
  { value: 'de', label: 'Deutsch' },
  { value: 'fr', label: 'Français' },
];

const RETURN_DAY: Date = new Date(2027, 2, 18);

const ReturnDay: FC = () => {
  const day = dateFormatter(useLocale(), { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <Card>
      <Text color="muted">The Salt Road</Text>
      <Text variant="heading">{day.format(RETURN_DAY)}</Text>
    </Card>
  );
};

const UseLocaleExample: FC = () => {
  const [locale, setLocale] = useState<Locale>('en-US');

  return (
    <View style={styles.example}>
      <Segments label="Language" options={LOCALES} value={locale} onChange={setLocale} />
      <EverykitProvider locale={locale}>
        <ReturnDay />
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { UseLocaleExample };
