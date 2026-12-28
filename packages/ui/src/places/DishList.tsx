import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useMoney } from '../base';
import { DishRow, type MenuDish } from './DishRow';

interface DishSection {
  readonly title: string;
  readonly dishes: readonly MenuDish[];
}

interface DishListProps {
  readonly sections: readonly DishSection[];
  /** A code such as EUR. */
  readonly currency: string;
  /** How many of each dish are ordered, by its id. Anything left out counts as none. */
  readonly value: Readonly<Record<string, number>>;
  readonly onChange: (value: Readonly<Record<string, number>>) => void;
}

const DishList: FC<DishListProps> = ({ sections, currency, value, onChange }) => {
  const money = useMoney(currency);
  const setCount = (id: string, count: number): void => onChange({ ...value, [id]: count });

  return (
    <View style={styles.menu}>
      {sections.map(({ title, dishes }) => (
        <View key={title}>
          <Text variant="heading">{title}</Text>
          {dishes.map((dish) => (
            <DishRow
              key={dish.id}
              dish={dish}
              price={money(dish.price, { short: true })}
              count={value[dish.id] ?? 0}
              onCount={setCount}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  menu: { gap: 24 },
});

export { DishList, type DishListProps, type DishSection };
