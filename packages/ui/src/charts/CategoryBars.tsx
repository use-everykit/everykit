import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, PanelRow, Text, useNumber } from '../base';
import { IconTile } from '../content';
import { type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { AlongTrack } from './AlongTrack';

interface CategoryAmount {
  readonly label: string;
  readonly icon: IconName;
  readonly amount: number;
  readonly limit: number;
}

interface CategoryBarsProps {
  readonly items: readonly CategoryAmount[];
  readonly format?: (amount: number) => string;
}

const CategoryBars: FC<CategoryBarsProps> = ({ items, format: ownFormat }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const labels = useLabels();
  const highest = Math.max(1, ...items.flatMap(({ amount, limit }) => [amount, limit]));

  return (
    <Group>
      {items.map(({ label, icon, amount, limit }) => {
        const isOver = amount > limit;
        const detail = isOver
          ? labels.overLimit(format(amount - limit))
          : labels.leftOf(format(limit - amount), format(limit));
        return (
          <PanelRow
            key={label}
            accessible
            aria-label={`${label}, ${format(amount)}, ${detail}`}
            style={styles.row}
          >
            <IconTile icon={icon} />
            <View style={styles.main}>
              <View style={styles.words}>
                <Text weight="semibold" style={styles.name}>
                  {label}
                </Text>
                <Text weight="semibold">{format(amount)}</Text>
              </View>
              <View style={styles.track}>
                <View
                  style={[
                    styles.bar,
                    { width: `${(amount / highest) * 100}%`, backgroundColor: colors.primary },
                  ]}
                />
                <AlongTrack share={limit / highest}>
                  <View
                    style={[
                      styles.limit,
                      { backgroundColor: colors.ink, borderColor: colors.surface },
                    ]}
                  />
                </AlongTrack>
              </View>
              <Text variant="small" color={isOver ? 'bad' : 'muted'}>
                {detail}
              </Text>
            </View>
          </PanelRow>
        );
      })}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: { columnGap: 14, paddingVertical: 12 },
  main: { flex: 1, gap: 3 },
  words: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12 },
  name: { flexGrow: 1, flexShrink: 1 },
  track: { height: 22, justifyContent: 'center', marginEnd: 4 },
  bar: { height: 12, borderRadius: 4 },
  // The border keeps the mark apart from a bar that runs past it.
  limit: {
    width: 8,
    height: 22,
    borderWidth: 2,
    borderTopWidth: 0,
    borderBottomWidth: 0,
  },
});

const MemoCategoryBars = memo(CategoryBars);

export { MemoCategoryBars as CategoryBars, type CategoryAmount, type CategoryBarsProps };
