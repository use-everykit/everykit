import { useId, useRef, useState, type FC } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type KeyDownEvent,
  type ScrollViewInstance,
  type TextInputKeyPressEvent,
} from 'react-native';

import {
  Group,
  Overlay,
  ScrollView,
  Text,
  useInsets,
  usePlaceStyle,
  useStableHandler,
  useWindowSize,
} from '../base';
import { useFontScale, useLabels, useTheme } from '../theme';
import { CommandBox } from './CommandBox';
import { COMMAND_ROW_HEIGHT, CommandRow, type Command } from './CommandRow';
import { findCommands, foldCommands } from './findCommands';

interface CommandSearchProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly commands: readonly Command[];
  readonly placeholder: string;
}

type SearchProps = Omit<CommandSearchProps, 'open'>;

/** React Native has no such role, and Android stops at names it does not know. */
const LISTBOX = { accessibilityRole: 'listbox' };

const PADDING: number = 2;
const MARGIN: number = 16;
/** How many rows stay in view above the chosen one while the list scrolls along. */
const ROWS_ABOVE: number = 2;

const Nothing: FC = () => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View role="status" style={[styles.nothing, place, { backgroundColor: colors.surface }]}>
      <Text color="muted">{labels.nothingFound}</Text>
    </View>
  );
};

const Search: FC<SearchProps> = ({ commands, placeholder, onClose }) => {
  const id = useId();
  const list = useRef<ScrollViewInstance>(null);
  const fontScale = useFontScale();
  const [query, setQuery] = useState<string>('');
  // The row that the enter key runs.
  const [at, setAt] = useState<number>(0);
  const folded = foldCommands(commands);
  const found = findCommands(folded, query);
  const rowId = (index: number): string => `${id}-${index}`;

  const run = (command: Command | undefined): void => {
    if (command === undefined) return;
    onClose();
    command.onPress();
  };
  const runNamed = useStableHandler((name: string): void =>
    run(commands.find(({ label }) => label === name)),
  );

  const move = (event: KeyDownEvent | TextInputKeyPressEvent): void => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.nativeEvent.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(found.length - 1, at + step));
    setAt(next);
    list.current?.scrollTo({
      y: (next - ROWS_ABOVE) * COMMAND_ROW_HEIGHT * fontScale,
      animated: false,
    });
  };

  return (
    <Group style={styles.results}>
      <CommandBox
        value={query}
        onChange={(text) => {
          setQuery(text);
          setAt(0);
        }}
        placeholder={placeholder}
        listId={id}
        selectedId={found.length > 0 ? rowId(at) : undefined}
        onKey={move}
        onSubmit={() => run(found[at])}
        onClose={onClose}
      />
      {found.length === 0 ? (
        <Nothing />
      ) : (
        <ScrollView ref={list} keyboardShouldPersistTaps="handled" style={styles.scroll}>
          <Group {...(Platform.OS === 'web' && LISTBOX)} id={id} aria-label={placeholder}>
            {found.map((command, index) => (
              <CommandRow
                key={command.label}
                label={command.label}
                {...(command.icon !== undefined && { icon: command.icon })}
                {...(command.keys !== undefined && { keys: command.keys })}
                id={rowId(index)}
                // A remote has no enter key, and marks the row it is on by itself.
                selected={!Platform.isTV && index === at}
                onRun={runNamed}
              />
            ))}
          </Group>
        </ScrollView>
      )}
    </Group>
  );
};

/** Finds what an app can do by typing. The arrow keys and enter work too. */
const CommandSearch: FC<CommandSearchProps> = ({ open, onClose, ...searchProps }) => {
  const { colors, corners } = useTheme();
  const { width, height } = useWindowSize();
  const { top } = useInsets();

  return (
    <Overlay open={open} onClose={onClose} label={searchProps.placeholder} placement="top">
      <View
        style={[
          styles.panel,
          {
            width: Math.min(560, width - MARGIN * 2),
            maxHeight: (height - top) * 0.7,
            marginTop: top + MARGIN,
            borderRadius: corners.outer + PADDING,
            backgroundColor: colors.canvas,
          },
        ]}
      >
        <Search {...searchProps} onClose={onClose} />
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  panel: { flexShrink: 1, padding: PADDING },
  results: { flexShrink: 1 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  nothing: { minHeight: 50, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
});

export { CommandSearch, type CommandSearchProps };
