import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Facts, numberFormatter, Segments, type Option } from '@everykit/ui';

type Locale = 'en-US' | 'de-DE' | 'en-IN';

const LOCALES: readonly Option<Locale>[] = [
  { value: 'en-US', label: 'US' },
  { value: 'de-DE', label: 'Germany' },
  { value: 'en-IN', label: 'India' },
];

const NumberFormatterExample: FC = () => {
  const [locale, setLocale] = useState<Locale>('en-US');
  const money = numberFormatter(locale, { style: 'currency', currency: 'EUR' });
  const percent = numberFormatter(locale, { style: 'percent', maximumFractionDigits: 1 });
  const count = numberFormatter(locale);

  return (
    <View style={styles.example}>
      <Segments label="Region" options={LOCALES} value={locale} onChange={setLocale} />
      <Facts
        items={[
          { term: 'Sales in May', detail: money.format(148230.5) },
          { term: 'More than in April', detail: percent.format(0.064) },
          { term: 'Visitors', detail: count.format(1204518) },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { NumberFormatterExample };
