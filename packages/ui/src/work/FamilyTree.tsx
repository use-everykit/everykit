import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { SideScroll } from '../base';
import { FamilyBranch, type FamilyUnit } from './FamilyBranch';

interface FamilyTreeProps {
  readonly label: string;
  /** The oldest generation, with everyone who comes from it inside. */
  readonly root: FamilyUnit;
  readonly onPressPerson?: (id: string) => void;
}

/** Couples are joined, and children hang from the line below them. Scrolls sideways when wide. */
const FamilyTree: FC<FamilyTreeProps> = ({ label, root, onPressPerson }) => {
  return (
    <SideScroll hasRingRoom role="group" aria-label={label} contentContainerStyle={styles.tree}>
      <FamilyBranch unit={root} onPressPerson={onPressPerson} />
    </SideScroll>
  );
};

const styles = StyleSheet.create({
  tree: { flexGrow: 1, justifyContent: 'center' },
});

export { FamilyTree, type FamilyTreeProps };
