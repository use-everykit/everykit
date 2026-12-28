import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, toneColors, type Tone } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface TagProps {
  readonly children: string;
  readonly tone?: Tone;
  readonly icon?: IconName;
}

const Tag: FC<TagProps> = ({ children, tone = 'neutral', icon }) => {
  const { colors } = useTheme();
  const { background, foreground } = toneColors[tone];

  return (
    <View style={[styles.tag, { backgroundColor: colors[background] }]}>
      {icon !== undefined && <Icon name={icon} size={16} color={foreground} />}
      <Text variant="small" weight="semibold" color={foreground} style={styles.label}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  label: { flexShrink: 1 },
});

const MemoTag = memo(Tag);

export { MemoTag as Tag, type TagProps };
