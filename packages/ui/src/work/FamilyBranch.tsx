import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle } from '../base';
import { Avatar, Tappable, type Person } from '../content';
import { useTheme } from '../theme';

interface FamilyMember extends Person {
  readonly id: string;
}

interface FamilyUnit {
  /** One person, or a couple. */
  readonly people: readonly [FamilyMember] | readonly [FamilyMember, FamilyMember];
  /** Each child, with a partner and children of their own if they have them. */
  readonly children?: readonly FamilyUnit[];
}

interface FamilyBranchProps {
  readonly unit: FamilyUnit;
  readonly onPressPerson: ((id: string) => void) | undefined;
}

interface HangerProps {
  readonly isFirst: boolean;
  readonly isLast: boolean;
}

const LINE: number = 3;

const PersonTile: FC<{
  readonly person: FamilyMember;
  readonly onPress: (() => void) | undefined;
}> = ({ person, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const { id: _, ...avatar } = person;

  return (
    <Tappable
      label={person.name}
      onPress={onPress}
      style={[styles.person, place, { backgroundColor: colors.surface }]}
    >
      <Avatar {...avatar} />
      <Text weight="semibold">{person.name}</Text>
    </Tappable>
  );
};

/** The line above one child. Those of brothers and sisters meet in one long line. */
const Hanger: FC<HangerProps> = ({ isFirst, isLast }) => {
  const { colors } = useTheme();
  const border = { borderColor: colors.line };

  if (isFirst || isLast) {
    return (
      <View style={styles.hanger}>
        <View style={[styles.half, isLast && [styles.lastHalf, border]]} />
        <View style={[styles.half, isFirst && [styles.firstHalf, border]]} />
      </View>
    );
  }
  return (
    <View style={[styles.hanger, styles.middle, border]}>
      <View style={[styles.longStem, { backgroundColor: colors.line }]} />
    </View>
  );
};

const FamilyBranch: FC<FamilyBranchProps> = ({ unit, onPressPerson }) => {
  const { colors } = useTheme();
  const { people, children = [] } = unit;
  const stem = <View style={[styles.stem, { backgroundColor: colors.line }]} />;

  return (
    <View style={styles.branch}>
      <Group direction="row">
        {people.map((person) => (
          <PersonTile
            key={person.id}
            person={person}
            onPress={onPressPerson && ((): void => onPressPerson(person.id))}
          />
        ))}
      </Group>
      {children.length > 0 && stem}
      {children.length > 0 && (
        <View style={styles.children}>
          {children.map((child, index) => (
            <View key={child.people[0].id} style={styles.child}>
              {children.length === 1 ? (
                stem
              ) : (
                <Hanger isFirst={index === 0} isLast={index === children.length - 1} />
              )}
              <View style={styles.beside}>
                <FamilyBranch unit={child} onPressPerson={onPressPerson} />
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const HANGER_HEIGHT: number = 28;
const BEND: number = 12;

const styles = StyleSheet.create({
  branch: { alignItems: 'center' },
  person: {
    minWidth: 76,
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 13,
    paddingTop: 11,
    paddingBottom: 8,
  },
  stem: { width: LINE, height: 15 },
  longStem: { width: LINE },
  children: { flexDirection: 'row' },
  child: { alignItems: 'center' },
  beside: { paddingHorizontal: 6 },
  hanger: { alignSelf: 'stretch', height: HANGER_HEIGHT, flexDirection: 'row' },
  middle: { justifyContent: 'center', borderTopWidth: LINE },
  half: { flex: 1 },
  // Half a line further, so that the lines run through the middle of the child.
  firstHalf: {
    marginStart: -LINE / 2,
    borderTopWidth: LINE,
    borderStartWidth: LINE,
    borderTopStartRadius: BEND,
  },
  lastHalf: {
    marginEnd: -LINE / 2,
    borderTopWidth: LINE,
    borderEndWidth: LINE,
    borderTopEndRadius: BEND,
  },
});

export { FamilyBranch, type FamilyBranchProps, type FamilyMember, type FamilyUnit };
