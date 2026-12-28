import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useMoney } from '../base';
import { useLabels, useTheme } from '../theme';
import { Tappable } from './Tappable';

interface ProductProps {
  readonly name: string;
  readonly price: number;
  /** The price before the sale. */
  readonly was?: number;
  /** A code such as EUR. */
  readonly currency: string;
  /** Fills the box it is in. */
  readonly picture: ReactNode;
  readonly onPress?: () => void;
}

const Product: FC<ProductProps> = ({ name, price, was, currency, picture, onPress }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const money = useMoney(currency);
  const now = money(price, { short: true });
  const before = was === undefined ? undefined : money(was, { short: true });
  const label = [name, now, before !== undefined && labels.was(before)].filter(Boolean).join(', ');

  return (
    <Tappable label={label} onPress={onPress} style={styles.product}>
      <View style={[styles.picture, { backgroundColor: colors.tint, borderRadius: corners.outer }]}>
        {picture}
      </View>
      <Text weight="semibold">{name}</Text>
      <View style={styles.prices}>
        {before !== undefined && (
          <Text variant="small" color="muted" style={styles.before}>
            {before}
          </Text>
        )}
        <Text variant="small" color="muted">
          {now}
        </Text>
      </View>
    </Tappable>
  );
};

const styles = StyleSheet.create({
  product: { flex: 1, outlineOffset: 4 },
  picture: { height: 138, marginBottom: 8, overflow: 'hidden' },
  prices: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6 },
  before: { textDecorationLine: 'line-through' },
});

export { Product, type ProductProps };
