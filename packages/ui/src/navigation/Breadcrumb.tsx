import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  ALONE,
  PART_GAP,
  PlaceContext,
  placeInGroup,
  Pressable,
  Text,
  usePlaceStyle,
} from '../base';
import { useTheme } from '../theme';
import { currentPage } from './currentPage';

interface BreadcrumbProps {
  /** What the path leads through, such as "Folder". */
  readonly label: string;
  /** From the top down to where you are. */
  readonly path: readonly string[];
  readonly onPress: (index: number) => void;
}

interface CrumbProps {
  readonly name: string;
  readonly isCurrent: boolean;
  readonly onPress: () => void;
}

const Crumb: FC<CrumbProps> = ({ name, isCurrent, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      {...currentPage(isCurrent)}
      role="link"
      onPress={onPress}
      style={({ pressed }) => [
        styles.crumb,
        place,
        { backgroundColor: isCurrent ? colors.primary : colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text
        weight={isCurrent ? 'semibold' : 'regular'}
        color={isCurrent ? 'onPrimary' : 'ink'}
        style={styles.name}
      >
        {name}
      </Text>
    </Pressable>
  );
};

const Breadcrumb: FC<BreadcrumbProps> = ({ label, path, onPress }) => {
  return (
    <View role="navigation" aria-label={label} style={styles.path}>
      {path.map((name, index) => (
        <PlaceContext
          key={path.slice(0, index + 1).join('/')}
          value={placeInGroup(ALONE, 'row', index, path.length, false)}
        >
          <Crumb name={name} isCurrent={index === path.length - 1} onPress={() => onPress(index)} />
        </PlaceContext>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  path: { flexDirection: 'row', flexWrap: 'wrap', gap: PART_GAP },
  crumb: {
    minHeight: 44,
    maxWidth: '100%',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  name: { fontSize: 16, lineHeight: 22 },
  pressed: { opacity: 0.75 },
});

export { Breadcrumb, type BreadcrumbProps };
