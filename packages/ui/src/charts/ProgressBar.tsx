import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter } from '../base';
import { useLocale, useTheme } from '../theme';

interface ProgressBarProps {
  readonly label: string;
  /** From 0 to 1. */
  readonly value: number;
}

const ProgressBar: FC<ProgressBarProps> = ({ label, value }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const share = Math.min(1, Math.max(0, value));

  return (
    <View
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(share * 100)}
      aria-valuetext={numberFormatter(locale, { style: 'percent' }).format(share)}
      style={styles.bar}
    >
      {share > 0 && <View style={{ flex: share, backgroundColor: colors.primary }} />}
      {share < 1 && <View style={{ flex: 1 - share, backgroundColor: colors.tint }} />}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: { height: 12, flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 6 },
});

const MemoProgressBar = memo(ProgressBar);

export { MemoProgressBar as ProgressBar, type ProgressBarProps };
