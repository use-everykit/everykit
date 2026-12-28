import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeftToRight, Text, useRoomForWords } from '../base';
import { Segments } from '../choices';
import { useLabels } from '../theme';
import {
  BODY,
  BODY_HEIGHT,
  BODY_WIDTH,
  pressSpot,
  type BodyView,
  type Pains,
  type PlacedPart,
} from './bodyShape';
import { BodySpotButton } from './BodySpotButton';

interface BodyMapProps {
  /** Which side of the body shows. */
  readonly view: BodyView;
  readonly onViewChange: (view: BodyView) => void;
  /** Where it hurts and how much, as in `{ 'front-left-knee': 'strong' }`. */
  readonly value: Pains;
  readonly onChange: (value: Pains) => void;
}

const BodyMap: FC<BodyMapProps> = ({ view, onViewChange, value, onChange }) => {
  const words = useRoomForWords(140);
  const labels = useLabels();
  const nameOf = ({ place, side }: PlacedPart, seenFrom: BodyView): string =>
    labels.bodyPart(place, seenFrom, side);
  const marked = (['front', 'back'] as const).flatMap((seenFrom) =>
    BODY[seenFrom].flatMap((part) => {
      const pain = value[part.spot];
      return pain === undefined ? [] : [{ part, pain, name: nameOf(part, seenFrom) }];
    }),
  );

  return (
    <View style={styles.map}>
      <Segments
        label={labels.sideOfBody}
        value={view}
        onChange={onViewChange}
        options={[
          { value: 'front', label: labels.bodyFront },
          { value: 'back', label: labels.bodyBack },
        ]}
      />
      <View style={styles.sides}>
        <LeftToRight style={styles.body}>
          {BODY[view].map((part) => (
            <BodySpotButton
              key={part.spot}
              part={part}
              name={nameOf(part, view)}
              pain={value[part.spot]}
              onPress={() => onChange(pressSpot(value, part.spot))}
            />
          ))}
        </LeftToRight>
        <View role="status" style={[styles.list, words]}>
          {marked.length === 0 && <Text weight="semibold">{labels.nothingMarked}</Text>}
          {marked.map(({ part, pain, name }) => (
            <View key={part.spot}>
              <Text weight="semibold">{name}</Text>
              <Text variant="small" color="muted">
                {labels.pains[pain]}
              </Text>
            </View>
          ))}
          <Text variant="small" color="muted">
            {labels.painHint}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map: { gap: 14 },
  sides: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 18 },
  body: { width: BODY_WIDTH, height: BODY_HEIGHT },
  list: { gap: 10 },
});

export { BodyMap, type BodyMapProps };
