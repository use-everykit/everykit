import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { BUTTON_GAP, Choice, radioKeys, tabStop, Text, useRoom, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Card } from './Card';

interface ShelfBadge<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly icon: IconName;
  /** How it was earned, or what is left to do. */
  readonly detail: string;
  readonly earned: boolean;
}

interface BadgeShelfProps<Value extends string> {
  readonly label: string;
  readonly badges: readonly ShelfBadge<Value>[];
  /** The badge that is explained below the shelf. */
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

interface BadgeProps extends Pick<ShelfBadge<string>, 'earned' | 'icon' | 'label'> {
  readonly index: number;
  readonly isChosen: boolean;
  readonly isTabStop: boolean;
  readonly isRoomy: boolean;
  readonly onPick: (index: number) => void;
}

/** With less room than this for text of the usual size, there are two in a row. */
const THREE_IN_A_ROW: number = 220;

const Badge: FC<BadgeProps> = ({
  label,
  icon,
  earned,
  index,
  isChosen,
  isTabStop,
  isRoomy,
  onPick,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View style={[styles.place, isRoomy ? styles.third : styles.half]}>
      <Choice
        role="radio"
        label={`${label}, ${earned ? labels.done : labels.notDone}`}
        checked={isChosen}
        isTabStop={isTabStop}
        onPress={() => onPick(index)}
        style={styles.badge}
      >
        <View style={[styles.outline, { borderColor: isChosen ? colors.primary : 'transparent' }]}>
          <View
            style={[
              styles.shape,
              earned
                ? { backgroundColor: colors.accent }
                : [styles.missing, { borderColor: colors.line }],
            ]}
          >
            <Icon
              name={icon}
              variant={earned ? 'tint' : 'line'}
              size={38}
              color={earned ? 'onAccent' : 'muted'}
            />
          </View>
        </View>
        <Text variant="small" weight={isChosen ? 'semibold' : 'regular'} style={styles.label}>
          {label}
        </Text>
      </Choice>
    </View>
  );
};

const MemoBadge = memo(Badge);

const BadgeShelf = <Value extends string>({
  label,
  badges,
  value,
  onChange,
}: BadgeShelfProps<Value>): ReactElement => {
  const { room, onLayout } = useRoom();
  const stop = tabStop(badges, value);
  const pick = useStableHandler((index: number): void => {
    const badge = badges[index];
    if (badge !== undefined) onChange(badge.value);
  });
  const isRoomy = room >= THREE_IN_A_ROW;
  const chosen = badges.find((badge) => badge.value === value);

  return (
    <View onLayout={onLayout} style={styles.shelf}>
      <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.badges}>
        {badges.map((badge, index) => (
          <MemoBadge
            key={badge.value}
            label={badge.label}
            icon={badge.icon}
            earned={badge.earned}
            index={index}
            isChosen={badge.value === value}
            isTabStop={badge.value === stop}
            isRoomy={isRoomy}
            onPick={pick}
          />
        ))}
      </View>
      {chosen !== undefined && (
        <Card aria-live="polite" style={styles.detail}>
          <Text>{chosen.detail}</Text>
        </Card>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  shelf: { gap: 14 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 },
  third: { width: '33.33%' },
  half: { width: '50%' },
  place: { paddingHorizontal: BUTTON_GAP / 2 },
  badge: { alignItems: 'center', gap: 4, paddingHorizontal: 2 },
  outline: {
    maxWidth: '100%',
    borderWidth: 3,
    borderTopStartRadius: 44,
    borderTopEndRadius: 44,
    borderBottomStartRadius: 20,
    borderBottomEndRadius: 20,
    padding: 3,
  },
  shape: {
    width: 76,
    maxWidth: '100%',
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopStartRadius: 38,
    borderTopEndRadius: 38,
    borderBottomStartRadius: 14,
    borderBottomEndRadius: 14,
  },
  missing: { borderWidth: 2, borderStyle: 'dashed' },
  label: { textAlign: 'center' },
  detail: { paddingHorizontal: 16, paddingVertical: 12 },
});

export { BadgeShelf, type BadgeShelfProps, type ShelfBadge };
