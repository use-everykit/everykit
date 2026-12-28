import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, Text, type IconVariant } from '@everykit/ui';

const VARIANTS: readonly IconVariant[] = ['line', 'tint', 'solid'];

const IconExample: FC = () => (
  <View style={styles.rows}>
    {VARIANTS.map((variant) => (
      <View key={variant} style={styles.row}>
        <Text variant="label" color="muted" style={styles.name}>
          {variant}
        </Text>
        <Icon name="cart" variant={variant} size={32} />
        <Icon name="heart" variant={variant} size={32} color="bad" />
        <Icon name="user" variant={variant} size={32} mark="plus" label="Invite" />
        <Icon name="bell" variant={variant} size={32} crossedOut label="Muted" />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  rows: { alignItems: 'center', gap: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 22 },
  name: { width: 44 },
});

export { IconExample };
