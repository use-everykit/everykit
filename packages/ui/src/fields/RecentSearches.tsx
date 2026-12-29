import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { BUTTON_GAP, gapForRing, Pressable, RING_ROOM, Text, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface RecentSearchesProps {
  readonly label: string;
  readonly items: readonly string[];
  readonly onPick: (text: string) => void;
  readonly onRemove: (text: string) => void;
  /** Adds a button that removes all of them. */
  readonly onClear?: () => void;
}

interface SearchRowProps {
  readonly text: string;
  readonly onPick: (text: string) => void;
  readonly onRemove: (text: string) => void;
}

const SearchRow: FC<SearchRowProps> = ({ text, onPick, onRemove }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View style={[styles.row, { borderColor: colors.line }]}>
      <Pressable
        role="button"
        onPress={() => onPick(text)}
        style={({ pressed }) => [styles.text, pressed && styles.pressed]}
      >
        <Icon name="history" size={19} color="muted" />
        <Text style={styles.label}>{text}</Text>
      </Pressable>
      <IconButton
        icon="x"
        label={labels.removeItem(text)}
        size="small"
        variant="plain"
        onPress={() => onRemove(text)}
      />
    </View>
  );
};

const MemoSearchRow = memo(SearchRow);

const RecentSearches: FC<RecentSearchesProps> = ({ label, items, onPick, onRemove, onClear }) => {
  const labels = useLabels();
  const pick = useStableHandler(onPick);
  const remove = useStableHandler(onRemove);
  if (items.length === 0) return null;

  return (
    <View role="group" aria-label={label}>
      {items.map((text) => (
        <MemoSearchRow key={text} text={text} onPick={pick} onRemove={remove} />
      ))}
      {onClear !== undefined && (
        <Button size="small" variant="plain" onPress={onClear} style={styles.clear}>
          {labels.clearAll}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: BUTTON_GAP,
    borderBottomWidth: 1,
    paddingVertical: gapForRing(2),
  },
  text: {
    ...RING_ROOM,
    marginEnd: 0,
    flex: 1,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 8,
  },
  label: { flex: 1 },
  pressed: { opacity: 0.75 },
  clear: { alignSelf: 'flex-start', marginTop: 6, ...RING_ROOM },
});

export { RecentSearches, type RecentSearchesProps };
