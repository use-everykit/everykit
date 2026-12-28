import { useState, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Tile, TileGrid } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useScript, useTheme, type Labels } from '../theme';
import { type BlockKind, type TextMark } from './styledText';
import { type RichTextEditor } from './useRichText';

type FormatItem = TextMark | Exclude<BlockKind, 'text'> | 'undo' | 'redo';

interface FormatBarProps {
  /** The one that the `RichTextField` has. */
  readonly editor: RichTextEditor;
  readonly items?: readonly FormatItem[];
}

interface FormatButtonProps extends Pick<FormatBarProps, 'editor'> {
  readonly item: FormatItem;
}

const ICONS: Readonly<Record<FormatItem, IconName>> = {
  bold: 'bold',
  italic: 'italic',
  underline: 'underline',
  strike: 'strike',
  heading: 'heading',
  bullet: 'list',
  number: 'list-numbers',
  undo: 'undo',
  redo: 'redo',
};

const ITEMS: readonly FormatItem[] = ['bold', 'italic', 'underline', 'strike', 'bullet', 'undo'];
/** Arabic letters have no italics. */
const JOINED_ITEMS: readonly FormatItem[] = ITEMS.filter((item) => item !== 'italic');

const NARROWEST: number = 46;

/** A press must not take the focus from the text, or its selection is gone. */
const keepsFocus = Platform.OS === 'web' && {
  onMouseDown: (event: Event): void => event.preventDefault(),
};

const labelOf = (labels: Labels, item: FormatItem): string =>
  item === 'undo' || item === 'redo' ? labels[item] : labels.textStyles[item];

const FormatButton: FC<FormatButtonProps> = ({ item, editor }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const label = labelOf(labels, item);

  if (item === 'undo' || item === 'redo') {
    const isUndo = item === 'undo';
    return (
      <IconButton
        icon={ICONS[item]}
        label={label}
        disabled={!(isUndo ? editor.canUndo : editor.canRedo)}
        onPress={isUndo ? editor.undo : editor.redo}
        style={styles.button}
      />
    );
  }

  const isKind = item === 'heading' || item === 'bullet' || item === 'number';
  const isOn = isKind ? editor.kind === item : editor.marks.includes(item);

  return (
    <Tile
      role="checkbox"
      label={label}
      checked={isOn}
      onPress={() => (isKind ? editor.toggleKind(item) : editor.toggleMark(item))}
      style={!isOn && { backgroundColor: colors.tint }}
    >
      <Icon name={ICONS[item]} color={isOn ? 'onPrimary' : 'onTint'} />
    </Tile>
  );
};

const FormatBar: FC<FormatBarProps> = ({ editor, items: givenItems }) => {
  const { isJoined } = useScript();
  const items = givenItems ?? (isJoined ? JOINED_ITEMS : ITEMS);
  const labels = useLabels();
  const [width, setWidth] = useState<number>(Infinity);
  const perRow = Math.max(1, Math.floor(width / NARROWEST));
  const rows = Math.max(1, Math.ceil(items.length / perRow));

  return (
    <View {...keepsFocus} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
      <TileGrid
        columns={Math.ceil(items.length / rows)}
        role="toolbar"
        aria-label={labels.textStyle}
      >
        {items.map((item) => (
          <FormatButton key={item} item={item} editor={editor} />
        ))}
      </TileGrid>
    </View>
  );
};

const styles = StyleSheet.create({
  button: { minWidth: 0, minHeight: 50 },
});

export { FormatBar, type FormatBarProps, type FormatItem };
