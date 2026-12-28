import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, EverykitProvider, localizeDigits, Segments, Text, type Option } from '@everykit/ui';

type Country = 'ar-EG' | 'ar-MA';

const COUNTRIES: readonly Option<Country>[] = [
  { value: 'ar-EG', label: 'Egypt' },
  { value: 'ar-MA', label: 'Morocco' },
];

/** Table 12 is reserved for 4 people. */
const NOTE: string = 'الطاولة 12 محجوزة لـ 4 أشخاص';

const LocalizeDigitsExample: FC = () => {
  const [country, setCountry] = useState<Country>('ar-EG');

  return (
    <View style={styles.example}>
      <Segments label="Country" options={COUNTRIES} value={country} onChange={setCountry} />
      <EverykitProvider locale={country} direction="rtl">
        <Card>
          <Text variant="heading">{localizeDigits(NOTE, country)}</Text>
        </Card>
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { LocalizeDigitsExample };
