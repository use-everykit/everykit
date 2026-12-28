import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, RING_ROOM, Text, useStableHandler } from '../base';
import { type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { ListItem } from './ListItem';

interface NotificationItem {
  readonly id: string;
  readonly icon: IconName;
  readonly title: string;
  readonly detail: string;
  readonly unread: boolean;
}

interface NotificationListProps {
  /** Such as "New" or the name of a day. */
  readonly title: string;
  readonly items: readonly NotificationItem[];
  readonly onPress: (id: string) => void;
  readonly onReadAll: () => void;
}

interface RowProps extends NotificationItem {
  readonly onPress: (id: string) => void;
}

const UnreadDot: FC = () => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View
      accessible
      role="img"
      aria-label={labels.unread}
      style={[styles.dot, { backgroundColor: colors.primary }]}
    />
  );
};

const Row: FC<RowProps> = ({ id, icon, title, detail, unread, onPress }) => (
  <ListItem
    icon={icon}
    title={title}
    detail={detail}
    weight={unread ? 'semibold' : 'regular'}
    trailing={unread ? <UnreadDot /> : null}
    onPress={() => onPress(id)}
  />
);

const MemoRow = memo(Row);

const NotificationList: FC<NotificationListProps> = ({ title, items, onPress, onReadAll }) => {
  const labels = useLabels();
  const press = useStableHandler(onPress);

  return (
    <View style={styles.list}>
      <View style={styles.header}>
        <Text variant="heading">{title}</Text>
        {items.some(({ unread }) => unread) && (
          <Button size="small" variant="plain" onPress={onReadAll} style={styles.readAll}>
            {labels.markAllAsRead}
          </Button>
        )}
      </View>
      <Group>
        {items.map((item) => (
          <MemoRow key={item.id} {...item} onPress={press} />
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  list: { gap: 6 },
  header: {
    minHeight: 44,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 16,
  },
  readAll: { ...RING_ROOM },
  dot: { width: 12, height: 12, borderRadius: 6 },
});

export { NotificationList, type NotificationItem, type NotificationListProps };
