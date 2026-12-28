import { memo, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  ALONE,
  PlaceContext,
  Text,
  usePlaceStyle,
  useRoomForWords,
  type FontWeight,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import { IconTile } from './IconTile';
import { Tappable } from './Tappable';

interface ListItemProps {
  readonly title: string;
  readonly detail?: string | undefined;
  readonly icon?: IconName;
  /** Before the text, such as an avatar. Replaces the icon. */
  readonly leading?: ReactNode;
  /** After the text. Without it an item that can be pressed shows an arrow, unless this is null. */
  readonly trailing?: ReactNode;
  /** Semibold makes an item stand out, such as one that is not read yet. */
  readonly weight?: FontWeight;
  readonly onPress?: (() => void) | undefined;
}

const ListItem: FC<ListItemProps> = ({
  title,
  detail,
  icon,
  leading,
  trailing,
  weight = 'regular',
  onPress,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const words = useRoomForWords(80);
  const arrow = onPress !== undefined && <Icon name="next" size={19} color="muted" />;
  const end = trailing === undefined ? arrow : trailing;

  return (
    <Tappable onPress={onPress} style={[styles.item, place, { backgroundColor: colors.surface }]}>
      <PlaceContext value={ALONE}>
        {leading ?? (icon !== undefined && <IconTile icon={icon} />)}
        <View style={trailing === undefined ? styles.text : words}>
          <Text weight={weight}>{title}</Text>
          {detail !== undefined && (
            <Text variant="small" color="muted">
              {detail}
            </Text>
          )}
        </View>
        {end !== null && end !== false && <View style={styles.end}>{end}</View>}
      </PlaceContext>
    </Tappable>
  );
};

const styles = StyleSheet.create({
  item: {
    minHeight: 62,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1 },
  end: { marginStart: 'auto' },
});

const MemoListItem = memo(ListItem);

export { MemoListItem as ListItem, type ListItemProps };
