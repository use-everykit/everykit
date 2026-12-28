import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Counter, IconButton } from '../actions';
import { Text, useRoomForWords } from '../base';
import { useLabels, useTheme } from '../theme';

interface MenuDish {
  readonly id: string;
  readonly name: string;
  /** Such as "Contains nuts". */
  readonly detail?: string;
  readonly price: number;
  readonly isSoldOut?: boolean;
}

interface DishRowProps {
  readonly dish: MenuDish;
  /** With its currency. */
  readonly price: string;
  readonly count: number;
  readonly onCount: (id: string, count: number) => void;
}

const DishRow: FC<DishRowProps> = ({ dish, price, count, onCount }) => {
  const words = useRoomForWords(130);
  const { colors } = useTheme();
  const labels = useLabels();
  const { id, name, detail, isSoldOut = false } = dish;

  return (
    <View style={[styles.dish, { borderColor: colors.line }]}>
      <View style={words}>
        <Text weight="semibold" color={isSoldOut ? 'muted' : 'ink'}>
          {name}
        </Text>
        {detail !== undefined && (
          <Text variant="small" color="muted">
            {detail}
          </Text>
        )}
      </View>
      <View style={styles.order}>
        {isSoldOut ? (
          <Text color="muted">{labels.soldOut}</Text>
        ) : (
          <>
            <Text weight="semibold">{price}</Text>
            {count === 0 ? (
              <IconButton
                icon="plus"
                label={labels.addItem(name)}
                size="small"
                onPress={() => onCount(id, 1)}
                style={styles.add}
              />
            ) : (
              <Counter
                label={name}
                value={count}
                variant="primary"
                onChange={(next) => onCount(id, next)}
              />
            )}
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dish: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    rowGap: 6,
    columnGap: 14,
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  order: { flexDirection: 'row', alignItems: 'center', gap: 14, marginStart: 'auto' },
  add: { minWidth: 44, minHeight: 44 },
});

const MemoDishRow = memo(DishRow);

export { MemoDishRow as DishRow, type DishRowProps, type MenuDish };
