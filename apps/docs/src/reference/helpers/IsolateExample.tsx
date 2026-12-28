import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, EverykitProvider, isolate, Switch, Text } from '@everykit/ui';

const COMPANY: string = 'Hofmann & Co.';

/** The invoice from this company is ready. */
const sentence = (company: string): string => `الفاتورة من ${company} جاهزة`;

const IsolateExample: FC = () => {
  const [isIsolated, setIsIsolated] = useState<boolean>(true);

  return (
    <View style={styles.example}>
      <EverykitProvider locale="ar" direction="rtl">
        <Card>
          <Text variant="heading">{sentence(isIsolated ? isolate(COMPANY) : COMPANY)}</Text>
        </Card>
      </EverykitProvider>
      <Switch value={isIsolated} onChange={setIsIsolated}>
        Keep the period after Co.
      </Switch>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { IsolateExample };
