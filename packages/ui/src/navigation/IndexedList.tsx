import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Platform, SectionList, StyleSheet, View, type ListViewToken } from 'react-native';

import { ALONE, PART_GAP, PlaceContext, placeInGroup, Text, useScrollDirection } from '../base';
import { useLocale, useTheme } from '../theme';
import { letterSections, type LetterSection } from './letterSections';
import { LetterStrip } from './LetterStrip';

interface IndexedListProps<Item> {
  readonly data: readonly Item[];
  readonly keyOf: (item: Item) => string;
  /** What it is sorted by. */
  readonly nameOf: (item: Item) => string;
  /** One row. Rows under the same letter join, so a `ListItem` gets the right corners. */
  readonly renderItem: (item: Item) => ReactNode;
}

const RETRY_DELAY: number = 50;
/** How long the list may still report rows it passed on the way to a letter. */
const SETTLE_TIME: number = 300;

const Gap = (): ReactElement => <View style={styles.gap} />;

/** A sorted list with the letters beside it, for contacts and the like. Scrolls on its own. */
const IndexedList = <Item,>({
  data,
  keyOf,
  nameOf,
  renderItem,
}: IndexedListProps<Item>): ReactElement => {
  const { colors } = useTheme();
  const locale = useLocale();
  const list = useRef<SectionList<Item, LetterSection<Item>>>(null);
  const target = useRef<number>(0);
  const jumpedAt = useRef<number>(0);
  const retry = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sections = useMemo<readonly LetterSection<Item>[]>(
    () => letterSections(data, nameOf, locale),
    [data, nameOf, locale],
  );
  const [letter, setLetter] = useState<string | undefined>(sections[0]?.letter);

  useEffect(() => (): void => clearTimeout(retry.current), []);

  // Item 0 is the letter itself, but on the web a sticky letter does not know where it is. The
  // list leaves room for the letter above item 1.
  const scrollToTarget = (): void =>
    list.current?.scrollToLocation({ sectionIndex: target.current, itemIndex: 1, animated: false });

  const jump = (to: string): void => {
    target.current = sections.findIndex((section) => section.letter === to);
    jumpedAt.current = Date.now();
    setLetter(to);
    scrollToTarget();
  };

  // SectionList does not accept a new function here later on.
  const follow = useCallback<(info: { viewableItems: readonly ListViewToken[] }) => void>(
    ({ viewableItems }) => {
      const section: unknown = viewableItems[0]?.section;
      if (Date.now() - jumpedAt.current < SETTLE_TIME) return;
      if (typeof section !== 'object' || section === null || !('letter' in section)) return;
      if (typeof section.letter === 'string') setLetter(section.letter);
    },
    [],
  );

  const direction = useScrollDirection();

  return (
    <View style={styles.row}>
      <SectionList
        ref={list}
        sections={sections}
        keyExtractor={keyOf}
        stickySectionHeadersEnabled
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={Gap}
        onViewableItemsChanged={follow}
        // Rows far down have no measured place yet, so this goes near them first.
        onScrollToIndexFailed={({ index, averageItemLength }) => {
          list.current?.getScrollResponder()?.scrollTo({
            y: index * averageItemLength,
            animated: false,
          });
          clearTimeout(retry.current);
          retry.current = setTimeout(scrollToTarget, RETRY_DELAY);
        }}
        renderSectionHeader={({ section }) => (
          <Text variant="heading" style={[styles.letter, { backgroundColor: colors.canvas }]}>
            {section.letter}
          </Text>
        )}
        renderItem={({ item, index, section }) => (
          <PlaceContext value={placeInGroup(ALONE, 'column', index, section.data.length, false)}>
            {renderItem(item)}
          </PlaceContext>
        )}
        style={[styles.list, direction.style]}
        contentContainerStyle={[direction.contentContainerStyle, Platform.isTV && styles.ringRoom]}
      />
      <LetterStrip
        letters={sections.map((section) => section.letter)}
        value={letter}
        onChange={jump}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexGrow: 1, flexShrink: 1, flexDirection: 'row', gap: 6 },
  list: { flex: 1 },
  // The list cuts off what is outside it, also the ring around a row.
  ringRoom: { paddingHorizontal: 6, paddingBottom: 6 },
  letter: { paddingHorizontal: 4, paddingVertical: 7 },
  gap: { height: PART_GAP },
});

export { IndexedList, type IndexedListProps };
