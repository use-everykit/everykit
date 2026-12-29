import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Hint, Icon, Text } from '@everykit/ui';

const HintExample: FC = () => (
  <View style={styles.row}>
    <Text>Service fee</Text>
    <Hint
      label="About the service fee"
      text="It covers card fees, insurance and phone support. You get it back if you cancel in time."
    >
      <Icon name="info" size={20} color="muted" />
    </Hint>
    <Text weight="semibold" style={styles.price}>
      $6.40
    </Text>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { marginStart: 'auto' },
});

export { HintExample };
