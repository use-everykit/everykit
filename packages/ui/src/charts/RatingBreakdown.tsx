import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, gapForRing, numberFormatter, radioKeys, Text, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { averageRating } from './ratings';

interface RatingBreakdownProps {
  readonly label: string;
  /** How many people gave one star, two stars and so on. */
  readonly counts: readonly number[];
  /** The number of stars whose reviews are shown. */
  readonly value: number | undefined;
  /** Runs with undefined when the chosen row is pressed again. */
  readonly onChange: (value: number | undefined) => void;
}

interface StarRowProps {
  readonly stars: number;
  readonly count: number;
  /** The width of its bar, compared to the longest one. */
  readonly share: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPress: (stars: number) => void;
}

const StarRow: FC<StarRowProps> = ({ stars, count, share, checked, isTabStop, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const amount = numberFormatter(useLocale()).format(count);

  return (
    <Choice
      role="radio"
      label={`${labels.starCount(stars)}, ${labels.ratings(count, amount)}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPress(stars)}
      style={[styles.row, checked && { backgroundColor: colors.tint }]}
    >
      <Text variant="label" style={styles.stars}>
        {stars}
      </Text>
      <Icon name="star" variant="solid" size={19} />
      <View style={styles.track}>
        {count > 0 && (
          <View
            style={[styles.bar, { width: `${share * 100}%`, backgroundColor: colors.primary }]}
          />
        )}
      </View>
      <Text variant="label" weight="regular" style={styles.count}>
        {amount}
      </Text>
    </Choice>
  );
};

const MemoStarRow = memo(StarRow);

const RatingBreakdown: FC<RatingBreakdownProps> = ({ label, counts, value, onChange }) => {
  const labels = useLabels();
  const locale = useLocale();
  const total = counts.reduce((sum, count) => sum + count, 0);
  const highest = Math.max(1, ...counts);
  const average = numberFormatter(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(averageRating(counts));

  const press = useStableHandler((stars: number): void =>
    onChange(stars === value ? undefined : stars),
  );

  return (
    <View style={styles.breakdown}>
      <View style={styles.average}>
        <Text variant="display" role="none">
          {average}
        </Text>
        <Text variant="small" color="muted">
          {labels.ratings(total, numberFormatter(locale).format(total))}
        </Text>
      </View>
      <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.rows}>
        {counts
          .map((count, index) => (
            <MemoStarRow
              key={index}
              stars={index + 1}
              count={count}
              share={count / highest}
              checked={index + 1 === value}
              isTabStop={index + 1 === (value ?? counts.length)}
              onPress={press}
            />
          ))
          .reverse()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  breakdown: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  average: { flexGrow: 1 },
  rows: { flexGrow: 10, flexBasis: 200, gap: gapForRing(0) },
  row: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 11,
    paddingHorizontal: 8,
  },
  stars: { minWidth: 10 },
  track: { flex: 1 },
  bar: { minWidth: 4, height: 12, borderRadius: 4 },
  count: { minWidth: 30, textAlign: 'end' },
});

const MemoRatingBreakdown = memo(RatingBreakdown);

export { MemoRatingBreakdown as RatingBreakdown, type RatingBreakdownProps };
