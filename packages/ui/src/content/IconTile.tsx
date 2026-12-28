import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { toneColors, type Tone } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface IconTileProps {
  readonly icon: IconName;
  readonly tone?: Tone;
}

const IconTile: FC<IconTileProps> = ({ icon, tone = 'neutral' }) => {
  const { colors } = useTheme();
  const { background, foreground } = toneColors[tone];

  return (
    <View style={[styles.tile, { backgroundColor: colors[background] }]}>
      <Icon name={icon} color={foreground} />
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    minWidth: 40,
    minHeight: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const MemoIconTile = memo(IconTile);

export { MemoIconTile as IconTile, type IconTileProps };
