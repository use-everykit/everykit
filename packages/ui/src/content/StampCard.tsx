import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, TileGrid, usePlaceStyle } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme, type ColorName } from '../theme';
import { Card } from './Card';

interface StampCardProps {
  readonly title: string;
  /** Such as "4 more, then a loaf is on us". */
  readonly detail: string;
  readonly icon: IconName;
  readonly stamps: number;
  readonly goal?: number;
}

interface StampProps {
  readonly number: number;
  readonly icon: IconName;
  readonly stamped: boolean;
  readonly isGift: boolean;
}

const COLUMNS: number = 5;

const Stamp: FC<StampProps> = ({ number, icon, stamped, isGift }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const background: ColorName = isGift ? 'accent' : stamped ? 'primary' : 'surface';
  const color: ColorName = isGift ? 'onAccent' : stamped ? 'onPrimary' : 'muted';

  return (
    <View style={[styles.stamp, place, { backgroundColor: colors[background] }]}>
      {stamped || isGift ? (
        <Icon
          name={stamped ? icon : 'gift'}
          variant={stamped ? 'solid' : 'line'}
          size={32}
          color={color}
        />
      ) : (
        <Text color={color} maxFontSizeMultiplier={1.6}>
          {number}
        </Text>
      )}
    </View>
  );
};

const MemoStamp = memo(Stamp);

const StampCard: FC<StampCardProps> = ({ title, detail, icon, stamps, goal = 10 }) => {
  const labels = useLabels();

  return (
    <Group>
      <Card style={styles.header}>
        <Text variant="heading">{title}</Text>
        <Text>{detail}</Text>
      </Card>
      <View accessible role="img" aria-label={labels.outOf(stamps, goal)}>
        <TileGrid columns={COLUMNS}>
          {Array.from({ length: goal }, (_, index) => (
            <MemoStamp
              key={index}
              number={index + 1}
              icon={icon}
              stamped={index < stamps}
              isGift={index === goal - 1}
            />
          ))}
        </TileGrid>
      </View>
    </Group>
  );
};

const styles = StyleSheet.create({
  header: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  stamp: { minHeight: 66, alignItems: 'center', justifyContent: 'center' },
});

export { StampCard, type StampCardProps };
