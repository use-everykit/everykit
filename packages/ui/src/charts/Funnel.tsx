import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter, Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';

interface FunnelStep {
  readonly label: string;
  readonly count: number;
}

interface FunnelProps {
  /** Each step has at most as many people as the one before. */
  readonly steps: readonly FunnelStep[];
}

const Funnel: FC<FunnelProps> = ({ steps }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const first = steps[0]?.count ?? 0;

  return (
    <View style={styles.funnel}>
      {steps.map(({ label, count }, index) => {
        const next = steps[index + 1];
        const amount = numberFormatter(locale).format(count);
        const stopped =
          next === undefined
            ? undefined
            : labels.stoppedHere(numberFormatter(locale).format(count - next.count));
        return (
          <View
            key={label}
            accessible
            aria-label={[`${label}: ${amount}`, stopped].filter(Boolean).join(', ')}
            style={styles.step}
          >
            <View style={styles.words}>
              <Text style={styles.name}>{label}</Text>
              <Text weight="semibold">{amount}</Text>
            </View>
            <View
              style={[
                styles.bar,
                {
                  width: `${first === 0 ? 0 : (count / first) * 100}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
            {stopped !== undefined && (
              <View style={styles.stopped}>
                <Icon name="down" size={17} color="muted" />
                <Text variant="small" color="muted" style={styles.name}>
                  {stopped}
                </Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  funnel: { gap: 6 },
  step: { gap: 5 },
  words: { flexDirection: 'row', gap: 12 },
  name: { flex: 1 },
  bar: {
    minWidth: 4,
    height: 30,
    borderTopStartRadius: 3,
    borderBottomStartRadius: 3,
    borderTopEndRadius: 11,
    borderBottomEndRadius: 11,
  },
  stopped: { flexDirection: 'row', alignItems: 'center', gap: 7 },
});

const MemoFunnel = memo(Funnel);

export { MemoFunnel as Funnel, type FunnelProps, type FunnelStep };
