import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { toneColors, type Tone } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface SignProps {
  readonly icon: IconName;
  readonly tone: Tone;
  readonly crossedOut?: boolean;
  readonly centered?: boolean;
}

const Sign: FC<SignProps> = ({ icon, tone, crossedOut = false, centered = false }) => {
  const { colors } = useTheme();
  const { background, foreground } = toneColors[tone];

  return (
    <View
      style={[styles.sign, centered && styles.centered, { backgroundColor: colors[background] }]}
    >
      <Icon name={icon} size={30} color={foreground} crossedOut={crossedOut} />
    </View>
  );
};

const styles = StyleSheet.create({
  sign: {
    minWidth: 64,
    minHeight: 64,
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    borderRadius: 20,
  },
  centered: { alignSelf: 'center' },
});

export { Sign, type SignProps };
