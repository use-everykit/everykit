import { useRef, useState, type FC, type ReactElement } from 'react';
import { FlatList, Platform, StyleSheet, View, type HostInstance } from 'react-native';

import {
  ALONE,
  PART_GAP,
  PlaceContext,
  placeInGroup,
  plainText,
  radioFocusKeys,
  Text,
  useScrollDirection,
  useStableHandler,
} from '../base';
import { RadioRow, type RadioOption } from '../choices';
import { Sheet } from '../overlays';
import { useLabels } from '../theme';
import { SearchField } from './SearchField';

interface OptionSheetProps<Value extends string> {
  readonly onClose: () => void;
  readonly title: string;
  readonly options: readonly RadioOption<Value>[];
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
}

interface OptionListProps<Value extends string> extends Pick<
  OptionSheetProps<Value>,
  'options' | 'value'
> {
  readonly onPick: (index: number) => void;
}

/** More options than this get a search field. */
const SEARCHABLE: number = 8;
const FIRST_ROWS: number = 14;
/** How many stay in view above the chosen one. */
const ROWS_ABOVE: number = 3;

const searchText = ({ label, detail = '', end = '' }: RadioOption<string>): string =>
  plainText(`${label} ${detail} ${end}`);

const Gap: FC = () => <View style={styles.gap} />;

/** Opens with the chosen row in view, and with the keyboard on it or on the first one. */
const OptionList = <Value extends string>({
  options,
  value,
  onPick,
}: OptionListProps<Value>): ReactElement => {
  const labels = useLabels();
  const direction = useScrollDirection();
  const list = useRef<FlatList<RadioOption<Value>>>(null);
  const isInView = useRef<boolean>(false);
  const hasFocused = useRef<boolean>(false);
  const chosen = options.findIndex((option) => option.value === value);

  const showChosen = (): void => {
    if (isInView.current) return;
    isInView.current = true;
    if (chosen >= FIRST_ROWS / 2) {
      list.current?.scrollToIndex({ index: chosen, viewPosition: 0.5, animated: false });
    }
  };

  const focusOnce = useStableHandler((row: HostInstance | null): void => {
    if (Platform.OS !== 'web' || row === null || hasFocused.current) return;
    hasFocused.current = true;
    // Waits until the sheet has remembered what opened it.
    queueMicrotask(() => row.focus());
  });

  return (
    <FlatList
      ref={list}
      data={options}
      keyExtractor={(option) => option.value}
      initialNumToRender={FIRST_ROWS}
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={showChosen}
      // Rows further down have no measured place yet. This goes about there.
      onScrollToIndexFailed={({ index, averageItemLength }) =>
        list.current?.scrollToOffset({
          offset: Math.max(0, index - ROWS_ABOVE) * averageItemLength,
          animated: false,
        })
      }
      ItemSeparatorComponent={Gap}
      ListEmptyComponent={
        <Text color="muted" role="status">
          {labels.nothingFound}
        </Text>
      }
      renderItem={({ item, index }) => (
        <PlaceContext value={placeInGroup(ALONE, 'column', index, options.length, false)}>
          <RadioRow
            ref={index === Math.max(0, chosen) ? focusOnce : undefined}
            label={item.label}
            detail={item.detail}
            end={item.end}
            index={index}
            checked={index === chosen}
            isTabStop={index === Math.max(0, chosen)}
            onPick={onPick}
          />
        </PlaceContext>
      )}
      style={[styles.list, direction.style]}
      contentContainerStyle={[styles.rows, direction.contentContainerStyle]}
    />
  );
};

const OptionSheet = <Value extends string>({
  onClose,
  title,
  options,
  value,
  onChange,
}: OptionSheetProps<Value>): ReactElement => {
  const labels = useLabels();
  const [query, setQuery] = useState<string>('');
  const isSearchable = options.length > SEARCHABLE;
  const texts = options.map(searchText);
  const typed = plainText(query.trim());
  const found = options.filter((_, index) => (texts[index] ?? '').includes(typed));

  const pick = useStableHandler((index: number): void => {
    const option = found[index];
    if (option === undefined) return;
    onChange(option.value);
    onClose();
  });

  return (
    <Sheet open onClose={onClose} title={title} scrolls={false}>
      {isSearchable && <SearchField label={labels.search} value={query} onChange={setQuery} />}
      <View
        {...radioFocusKeys}
        role="radiogroup"
        aria-label={title}
        style={[styles.results, isSearchable && styles.steady]}
      >
        <OptionList options={found} value={value} onPick={pick} />
      </View>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  results: { flexShrink: 1 },
  // Keeps the sheet from jumping while the list gets shorter.
  steady: { minHeight: 300 },
  // Wider than its rows, or it would cut off the ring around the one with the focus.
  list: { flexGrow: 0, flexShrink: 1, margin: -5 },
  rows: { padding: 5 },
  gap: { height: PART_GAP },
});

export { OptionSheet, type OptionSheetProps };
