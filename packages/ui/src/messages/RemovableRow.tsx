import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { PanelRow, Text, useRoomForWords } from '../base';
import { IconTile } from '../content';
import { type IconName } from '../icons';

interface RemovableRowProps {
  readonly id: string;
  readonly icon: IconName;
  readonly title: string;
  readonly detail?: string | undefined;
  readonly action: string;
  /** Read aloud in place of the action, as every row has the same one. */
  readonly actionLabel: string;
  readonly onPress: (id: string) => void;
}

/** The button goes below the text where there is little room, such as with large letters. */
const RemovableRow: FC<RemovableRowProps> = ({
  id,
  icon,
  title,
  detail,
  action,
  actionLabel,
  onPress,
}) => {
  const words = useRoomForWords(136, 54);
  return (
    <PanelRow style={styles.row}>
      <View style={[styles.item, words]}>
        <IconTile icon={icon} />
        <View style={styles.text}>
          <Text>{title}</Text>
          {detail !== undefined && (
            <Text variant="small" color="muted">
              {detail}
            </Text>
          )}
        </View>
      </View>
      <Button size="small" variant="secondary" aria-label={actionLabel} onPress={() => onPress(id)}>
        {action}
      </Button>
    </PanelRow>
  );
};

const styles = StyleSheet.create({
  row: { flexWrap: 'wrap', paddingVertical: 11 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  text: { flex: 1 },
});

const MemoRemovableRow = memo(RemovableRow);

export { MemoRemovableRow as RemovableRow, type RemovableRowProps };
