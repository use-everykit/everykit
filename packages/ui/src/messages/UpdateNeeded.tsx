import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle, useRoom } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { type MessageAction } from './action';
import { MessagePage } from './MessagePage';

interface UpdateNeededProps {
  /** The version on this device. */
  readonly current: string;
  /** The oldest version that still works. */
  readonly needed: string;
  readonly title: string;
  readonly text?: string;
  readonly onUpdate: () => void;
  readonly secondAction?: MessageAction;
}

interface VersionProps {
  readonly label: string;
  readonly version: string;
  readonly isNeeded?: boolean;
}

const Version: FC<VersionProps> = ({ label, version, isNeeded = false }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = isNeeded ? 'onPrimary' : 'ink';

  return (
    <View
      accessible
      aria-label={`${label} ${version}`}
      style={[
        styles.version,
        place,
        { backgroundColor: isNeeded ? colors.primary : colors.surface },
      ]}
    >
      <Text variant="small" color={color}>
        {label}
      </Text>
      <Text variant="display" role="presentation" color={color} style={styles.number}>
        {version}
      </Text>
    </View>
  );
};

const Arrow: FC = () => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.arrow, place, { backgroundColor: colors.surface }]}>
      <Icon name="next" />
    </View>
  );
};

const ROOM_FOR_ARROW: number = 240;

const UpdateNeeded: FC<UpdateNeededProps> = ({
  current,
  needed,
  title,
  text,
  onUpdate,
  secondAction,
}) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();

  return (
    <MessagePage
      top={
        <Group direction="row" onLayout={onLayout}>
          <Version label={labels.youHave} version={current} />
          {room >= ROOM_FOR_ARROW && <Arrow />}
          <Version label={labels.youNeed} version={needed} isNeeded />
        </Group>
      }
      title={title}
      text={text}
      action={{ label: labels.update, onPress: onUpdate }}
      secondAction={secondAction}
    />
  );
};

const styles = StyleSheet.create({
  version: { flex: 1, paddingHorizontal: 16, paddingVertical: 14 },
  number: { fontSize: 35, lineHeight: 40, letterSpacing: -1.4 },
  arrow: { justifyContent: 'center', paddingHorizontal: 12 },
});

export { UpdateNeeded, type UpdateNeededProps };
