import { type FC, type ReactNode } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { IconButton } from '../actions';
import { Group, Text } from '../base';
import { Avatar, Card, ListItem, Picture } from '../content';
import { Steps } from '../navigation';
import { useLabels } from '../theme';

interface Courier {
  readonly name: string;
  /** Such as "White van, 4 parcels". */
  readonly detail: string;
  readonly photo?: ImageSourcePropType;
}

interface ParcelMapProps {
  /** Fills the box it is in. */
  readonly map: ReactNode;
  /** Such as "At your door around 14:20". */
  readonly title: string;
  readonly detail: string;
  /** Counts from one. */
  readonly step: number;
  readonly stepCount: number;
  /** The name of the step, such as "on the way". */
  readonly stepName: string;
  readonly courier: Courier;
  readonly onCall: () => void;
}

const ParcelMap: FC<ParcelMapProps> = ({
  map,
  title,
  detail,
  step,
  stepCount,
  stepName,
  courier,
  onCall,
}) => {
  const labels = useLabels();

  return (
    <Group>
      <Picture height={210}>{map}</Picture>
      <Card style={styles.progress}>
        <Text variant="heading">{title}</Text>
        <Text>{detail}</Text>
        <View style={styles.steps}>
          <Steps count={stepCount} current={step} label={stepName} />
        </View>
      </Card>
      <Group direction="row">
        <View style={styles.courier}>
          <ListItem
            title={courier.name}
            detail={courier.detail}
            leading={<Avatar name={courier.name} source={courier.photo} variant="accent" />}
          />
        </View>
        <IconButton
          icon="phone"
          label={labels.call(courier.name)}
          variant="primary"
          onPress={onCall}
          style={styles.call}
        />
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  progress: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  steps: { paddingTop: 8 },
  courier: { flex: 1 },
  call: { minWidth: 62 },
});

export { ParcelMap, type Courier, type ParcelMapProps };
