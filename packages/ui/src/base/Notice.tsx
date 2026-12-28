import { type FC } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import { usePlaceStyle } from './place';
import { Text } from './Text';
import { toneColors, type Tone } from './tone';

interface NoticeProps {
  readonly children: string;
  readonly tone?: Tone;
  readonly icon?: IconName;
  readonly style?: StyleProp<ViewStyle>;
}

const Notice: FC<NoticeProps> = ({ children, tone = 'neutral', icon, style }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const { background, foreground } = toneColors[tone];

  return (
    <View
      accessible
      role={tone === 'bad' ? 'alert' : 'status'}
      style={[styles.notice, place, { backgroundColor: colors[background] }, style]}
    >
      {icon !== undefined && (
        <View>
          <Icon name={icon} size={19} color={foreground} />
        </View>
      )}
      <Text variant="small" color={foreground} style={styles.text}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  notice: { flexDirection: 'row', gap: 9, paddingHorizontal: 16, paddingVertical: 10 },
  text: { flexShrink: 1 },
});

export { Notice, type NoticeProps };
