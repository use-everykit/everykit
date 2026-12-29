import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Stepper, TextField, useTheme, useToast } from '@everykit/ui';

import { ORDER_SCREEN } from '@/catalog';
import { Code, Prose, Section } from '@/components';

const OrderScreen: FC = () => {
  const showToast = useToast();
  const [name, setName] = useState<string>('');
  const [loaves, setLoaves] = useState<number>(2);

  return (
    <View style={styles.order}>
      <TextField label="Your name" value={name} onChange={setName} />
      <Stepper label="Loaves" min={1} max={9} value={loaves} onChange={setLoaves} />
      <Button icon="check" onPress={() => showToast('Your bread is ordered')}>
        Order
      </Button>
    </View>
  );
};

/** A whole screen of code, and what it draws. */
const Start: FC = () => {
  const { colors } = useTheme();

  return (
    <Section large title="Write a screen once">
      <Prose size="large" color="muted">
        This code runs as it is on phones, tablets, the web, computers and a TV. For watches there
        are [components of their own](/watch).
      </Prose>
      <div className="start">
        <Code title="OrderScreen.tsx">{ORDER_SCREEN}</Code>
        <View
          role="region"
          aria-label="The screen that the code draws"
          style={[styles.result, { backgroundColor: colors.accent }]}
        >
          <View style={[styles.card, { backgroundColor: colors.canvas }]}>
            <OrderScreen />
          </View>
        </View>
      </div>
    </Section>
  );
};

const styles = StyleSheet.create({
  result: { justifyContent: 'center', borderRadius: 17, padding: 24, paddingVertical: 48 },
  card: { width: '100%', maxWidth: 400, alignSelf: 'center', borderRadius: 24 },
  order: { gap: 16, padding: 20 },
});

export { Start };
