import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { type ColorName } from '../theme';
import { Swatch } from './Swatch';

interface KeyRowProps {
  readonly label: string;
  readonly amount: string;
  readonly color: ColorName;
}

/** What a color in a chart stands for, and how much of it there is. */
const KeyRow: FC<KeyRowProps> = ({ label, amount, color }) => {
  return (
    <View accessible aria-label={`${label}: ${amount}`} style={styles.row}>
      <Swatch color={color} />
      <Text style={styles.label}>{label}</Text>
      <Text weight="semibold">{amount}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 7 },
  label: { flex: 1 },
});

export { KeyRow, type KeyRowProps };
