import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatDay, Notice, useMoney } from '../base';
import { useLabels, useLocale } from '../theme';
import { LineChart } from './LineChart';

interface DayPrice {
  /** An ISO day such as 2027-01-08. */
  readonly day: string;
  readonly price: number;
}

interface PriceHistoryProps {
  readonly name: string;
  /** From the oldest price to today's, at even intervals. */
  readonly prices: readonly DayPrice[];
  readonly currency: string;
  /** The index of the chosen price. */
  readonly value: number;
  readonly onChange: (value: number) => void;
  /** Where the chart starts, because prices seldom come close to zero. */
  readonly min?: number;
  readonly max?: number;
}

const PriceHistory: FC<PriceHistoryProps> = ({
  name,
  prices,
  currency,
  value,
  onChange,
  min = 0,
  max = min,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const money = useMoney(currency);
  const format = (price: number): string => money(price, { short: true });
  const lowest = prices.reduce<DayPrice | undefined>(
    (best, price) => (best === undefined || price.price < best.price ? price : best),
    undefined,
  );
  const latest = prices.at(-1);
  const last = prices.length - 1;
  // An even number of prices has none in the middle.
  const marked = prices.filter((_, index) => index === 0 || index === last || index * 2 === last);

  return (
    <View style={styles.history}>
      <LineChart
        label={name}
        steps
        data={prices.map(({ day, price }) => ({
          label: labels.onDay(name, formatDay(day, locale)),
          value: price,
        }))}
        value={value}
        onChange={onChange}
        format={format}
        min={min}
        max={max}
        axis={marked.map(({ day }) => formatDay(day, locale, { day: 'numeric', month: 'short' }))}
      />
      {lowest !== undefined && latest !== undefined && (
        <Notice tone="good" icon="trend-down">
          {`${labels.lowestPrice(format(lowest.price), formatDay(lowest.day, locale))} ${labels.priceNow(format(latest.price))}`}
        </Notice>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  history: { gap: 14 },
});

const MemoPriceHistory = memo(PriceHistory);

export { MemoPriceHistory as PriceHistory, type DayPrice, type PriceHistoryProps };
