import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, Text, useNumber, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme, type ColorName } from '../theme';
import { moveShare, type Share } from './moveShare';
import { SliderTrack } from './SliderTrack';

interface SharesProps<Key extends string> {
  readonly label: string;
  /** Whole amounts. Their sum stays the same while they change. */
  readonly shares: readonly Share<Key>[];
  readonly onChange: (shares: readonly Share<Key>[]) => void;
  readonly format?: (amount: number) => string;
}

interface ShareRowProps {
  readonly label: string;
  readonly amount: number;
  readonly text: string;
  readonly total: number;
  readonly color: ColorName;
  readonly isLocked: boolean;
  readonly index: number;
  readonly onMove: (index: number, amount: number) => void;
  readonly onLock: (index: number) => void;
}

const ShareRow: FC<ShareRowProps> = ({
  label,
  amount,
  text,
  total,
  color,
  isLocked,
  index,
  onMove,
  onLock,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View>
      <View style={styles.header}>
        <View style={[styles.color, { backgroundColor: colors[color] }]} />
        <Text style={styles.name}>{label}</Text>
        <Text weight="semibold">{text}</Text>
        <Pressable
          role="button"
          aria-label={labels.keepShare(label)}
          aria-pressed={isLocked}
          onPress={() => onLock(index)}
          style={[styles.lock, isLocked && { backgroundColor: colors.tint }]}
        >
          <Icon
            name={isLocked ? 'lock' : 'unlock'}
            size={19}
            color={isLocked ? 'onTint' : 'muted'}
          />
        </Pressable>
      </View>
      <SliderTrack
        label={label}
        value={amount}
        text={text}
        scale={{ min: 0, max: total, step: 1 }}
        disabled={isLocked}
        onChange={(next) => onMove(index, next)}
      />
    </View>
  );
};

const MemoShareRow = memo(ShareRow);

const Shares = <Key extends string>({
  label,
  shares,
  onChange,
  format: ownFormat,
}: SharesProps<Key>): ReactElement => {
  const { colors, corners } = useTheme();
  const percent = useNumber({ style: 'percent' });
  const format = ownFormat ?? ((amount: number): string => percent(amount / 100));
  const total = shares.reduce((sum, { amount }) => sum + amount, 0);
  const summary = shares.map((share) => `${share.label} ${format(share.amount)}`).join(', ');

  const move = useStableHandler((index: number, amount: number): void => {
    const share = shares[index];
    if (share !== undefined) onChange(moveShare(shares, share.value, amount));
  });
  const toggleLock = useStableHandler((index: number): void =>
    onChange(
      shares.map((share, at) =>
        at === index ? { ...share, locked: share.locked !== true } : share,
      ),
    ),
  );

  return (
    <View role="group" aria-label={label} style={styles.shares}>
      <View
        accessible
        role="img"
        aria-label={`${label}: ${summary}`}
        style={[styles.bar, { borderRadius: corners.outer * 0.65 }]}
      >
        {shares
          .filter(({ amount }) => amount > 0)
          .map(({ value, amount, color }) => (
            <View
              key={value}
              style={[styles.part, { flex: amount, backgroundColor: colors[color] }]}
            />
          ))}
      </View>
      {shares.map((share, index) => (
        <MemoShareRow
          key={share.value}
          label={share.label}
          amount={share.amount}
          text={format(share.amount)}
          total={total}
          color={share.color}
          isLocked={share.locked === true}
          index={index}
          onMove={move}
          onLock={toggleLock}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  shares: { gap: 8 },
  bar: { height: 30, flexDirection: 'row', gap: 2, overflow: 'hidden' },
  part: { borderRadius: 4 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  color: { width: 14, height: 14, borderRadius: 5 },
  name: { flex: 1 },
  lock: {
    minWidth: 44,
    minHeight: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { Shares, type SharesProps };
