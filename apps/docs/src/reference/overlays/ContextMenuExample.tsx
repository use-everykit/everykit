import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { ContextMenu, Text, useTheme } from '@everykit/ui';

const ContextMenuExample: FC = () => {
  const { colors } = useTheme();
  const [message, setMessage] = useState<string>('Press and hold the photo, or right-click it.');

  return (
    <View style={styles.page}>
      <ContextMenu
        label="Photo of the dunes"
        onPress={() => setMessage('Photo opened')}
        items={[
          { label: 'Save', icon: 'download', onPress: () => setMessage('Photo saved') },
          { label: 'Send', icon: 'send', onPress: () => setMessage('Photo sent') },
          {
            label: 'Delete',
            icon: 'trash',
            danger: true,
            onPress: () => setMessage('Photo deleted'),
          },
        ]}
      >
        <View style={[styles.photo, { backgroundColor: colors.noteTint }]}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 280 170"
            preserveAspectRatio="xMidYMid slice"
          >
            <Circle cx={206} cy={50} r={20} fill={colors.accent} />
            <Path d="M0 118q70-52 140-12t140-20v84H0z" fill={colors.accent} />
            <Path d="M0 146q90-34 170-8t110-12v44H0z" fill={colors.warnTint} />
          </Svg>
        </View>
      </ContextMenu>
      <Text variant="small" color="muted" aria-live="polite">
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { alignItems: 'center', gap: 12 },
  photo: { width: 280, height: 170, overflow: 'hidden', borderRadius: 17 },
});

export { ContextMenuExample };
