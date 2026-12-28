import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter } from '../base';
import { useLocale } from '../theme';
import { KeyRow } from './KeyRow';
import { PartsBar } from './PartsBar';
import { seriesColor } from './series';

interface SplitPart {
  readonly label: string;
  readonly value: number;
}

interface SplitBarProps {
  readonly label: string;
  readonly parts: readonly SplitPart[];
  /** Writes the value of a part. Without it every part shows its percentage. */
  readonly format?: (value: number) => string;
}

const SplitBar: FC<SplitBarProps> = ({ label, parts, format }) => {
  const locale = useLocale();
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  const percentage = numberFormatter(locale, { style: 'percent' });

  return (
    <View role="group" aria-label={label} style={styles.split}>
      <PartsBar
        height={30}
        parts={parts.map(({ value }, index) => ({ amount: value, color: seriesColor(index) }))}
      />
      <View>
        {parts.map((part, index) => (
          <KeyRow
            key={part.label}
            label={part.label}
            amount={format?.(part.value) ?? percentage.format(total === 0 ? 0 : part.value / total)}
            color={seriesColor(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  split: { gap: 12 },
});

const MemoSplitBar = memo(SplitBar);

export { MemoSplitBar as SplitBar, type SplitBarProps, type SplitPart };
