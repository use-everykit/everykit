import { memo, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { RING_INSIDE, SideScroll, Text, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Avatar } from './Avatar';
import { type Person } from './AvatarGroup';
import { Tappable } from './Tappable';

interface StoryPerson extends Person {
  readonly id: string;
  /** How many stories there are, and how many of them were seen. */
  readonly count: number;
  readonly seen: number;
}

interface StoryRowProps {
  readonly people: readonly StoryPerson[];
  readonly onPress: (id: string) => void;
  /** Puts a circle in front for a story of your own. */
  readonly add?: { readonly label: string; readonly onPress: () => void };
}

interface StoryProps {
  readonly name: string;
  readonly label: string;
  readonly onPress: () => void;
  readonly children: ReactNode;
}

interface PersonStoryProps extends StoryPerson {
  readonly onPress: (id: string) => void;
}

interface RingProps {
  readonly count: number;
  readonly seen: number;
}

const SIDE: number = 78;
const FACE: number = 60;
const RADIUS: number = 36;
const LENGTH: number = 2 * Math.PI * RADIUS;
const GAP: number = 9;

const Ring: FC<RingProps> = ({ count, seen }) => {
  const { colors } = useTheme();
  const piece = LENGTH / count;
  const gap = count > 1 ? GAP : 0;

  return (
    <Svg width={SIDE} height={SIDE} style={StyleSheet.absoluteFill}>
      {Array.from({ length: count }, (_, index) => (
        <Circle
          key={index}
          cx={SIDE / 2}
          cy={SIDE / 2}
          r={RADIUS}
          fill="none"
          stroke={index < seen ? colors.line : colors.primary}
          strokeWidth={index < seen ? 2 : 5}
          strokeDasharray={[piece - gap, LENGTH - piece + gap]}
          strokeDashoffset={-(index * piece + gap / 2)}
          transform={`rotate(-90 ${SIDE / 2} ${SIDE / 2})`}
        />
      ))}
    </Svg>
  );
};

const Story: FC<StoryProps> = ({ name, label, onPress, children }) => {
  return (
    <Tappable label={label} onPress={onPress} style={styles.story}>
      <View style={styles.face}>{children}</View>
      <Text variant="small" style={styles.name}>
        {name}
      </Text>
    </Tappable>
  );
};

const PersonStory: FC<PersonStoryProps> = ({ id, count, seen, onPress, ...person }) => {
  const labels = useLabels();

  return (
    <Story
      name={person.name}
      label={`${person.name}, ${labels.newStories(count - seen, count)}`}
      onPress={() => onPress(id)}
    >
      <Ring count={count} seen={seen} />
      <Avatar {...person} size={FACE} />
    </Story>
  );
};

const MemoPersonStory = memo(PersonStory);

const StoryRow: FC<StoryRowProps> = ({ people, onPress, add }) => {
  const { colors } = useTheme();
  const press = useStableHandler(onPress);

  return (
    <SideScroll contentContainerStyle={styles.row}>
      {add !== undefined && (
        <Story name={add.label} label={add.label} onPress={add.onPress}>
          <View style={[styles.add, { backgroundColor: colors.tint }]}>
            <Icon name="plus" color="onTint" />
          </View>
        </Story>
      )}
      {people.map((person) => (
        <MemoPersonStory key={person.id} {...person} onPress={press} />
      ))}
    </SideScroll>
  );
};

const styles = StyleSheet.create({
  row: { gap: 6 },
  story: { outlineOffset: RING_INSIDE, width: SIDE + 8, alignItems: 'center', gap: 6 },
  face: { width: SIDE, height: SIDE, alignItems: 'center', justifyContent: 'center' },
  add: {
    width: FACE,
    height: FACE,
    borderRadius: FACE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { textAlign: 'center' },
});

export { StoryRow, type StoryPerson, type StoryRowProps };
