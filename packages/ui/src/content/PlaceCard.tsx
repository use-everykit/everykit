import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group } from '../base';
import { useLabels } from '../theme';
import { ListItem } from './ListItem';
import { Picture } from './Picture';

interface PlaceCardProps {
  readonly name: string;
  /** Such as "350 m, open until 19:00". */
  readonly detail: string;
  /** Fills the box it is in. */
  readonly map: ReactNode;
  readonly onDirections: () => void;
}

const PlaceCard: FC<PlaceCardProps> = ({ name, detail, map, onDirections }) => {
  const labels = useLabels();

  return (
    <Group>
      <Picture height={180} color="surface">
        {map}
      </Picture>
      <Group direction="row">
        <View style={styles.text}>
          <ListItem title={name} detail={detail} weight="semibold" />
        </View>
        <IconButton
          icon="turn-right"
          label={`${labels.directions}, ${name}`}
          variant="primary"
          onPress={onDirections}
          style={styles.directions}
        />
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  text: { flex: 1 },
  directions: { minWidth: 62 },
});

export { PlaceCard, type PlaceCardProps };
