import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, EverykitProvider, localizeDigits, Switch, Text, verbatim } from '@everykit/ui';

const BOOKING: string = 'BK-2204-71';

/** The number of a booking for room 12. */
const sentence = (booking: string): string => `رقم الحجز ${booking} للغرفة 12`;

const VerbatimExample: FC = () => {
  const [isKept, setIsKept] = useState<boolean>(true);
  const text = sentence(isKept ? verbatim(BOOKING) : BOOKING);

  return (
    <View style={styles.example}>
      <EverykitProvider locale="ar-EG" direction="rtl">
        <Card>
          <Text variant="heading">{localizeDigits(text, 'ar-EG')}</Text>
        </Card>
      </EverykitProvider>
      <Switch value={isKept} onChange={setIsKept}>
        Keep the booking number
      </Switch>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { VerbatimExample };
