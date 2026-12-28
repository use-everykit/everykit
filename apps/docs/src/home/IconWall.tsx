import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, useTheme, type IconName, type IconVariant } from '@everykit/ui';

const VARIANTS: readonly IconVariant[] = ['line', 'tint', 'solid'];

const ICONS: readonly IconName[] = [
  'home',
  'heart',
  'cart',
  'camera',
  'calendar',
  'bell',
  'map',
  'train',
  'bike',
  'ferry',
  'sun',
  'storm',
  'cup',
  'bread',
  'carrot',
  'fork-knife',
  'music',
  'mic',
  'headphones',
  'trophy',
  'star',
  'gift',
  'key',
  'lock',
  'bank',
  'receipt',
  'briefcase',
  'laptop',
  'watch',
  'tv',
  'printer',
  'paw',
  'tooth',
  'tent',
  'mountain',
  'flame',
  'drop',
  'thermometer',
  'footprints',
  'moon',
  'cloud-sun',
  'ticket',
  'folder',
  'translate',
  'fingerprint',
  'gear',
  'wifi',
  'pot',
];

const IconWall: FC = () => {
  const { colors } = useTheme();

  return (
    <div className="icon-wall">
      {ICONS.map((name, index) => (
        <View key={name} style={[styles.cell, { backgroundColor: colors.surface }]}>
          <Icon name={name} variant={VARIANTS[index % VARIANTS.length] ?? 'line'} size={30} />
        </View>
      ))}
    </div>
  );
};

const styles = StyleSheet.create({
  cell: {
    aspectRatio: 1.1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
});

export { IconWall };
