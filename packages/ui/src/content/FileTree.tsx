import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { gapForRing, Pressable, Text, toggled, useRoomForWords, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface FileNode {
  readonly id: string;
  readonly name: string;
  readonly icon?: IconName;
  /** Such as the size. */
  readonly detail?: string;
  /** Makes it a folder, even when it is empty. */
  readonly children?: readonly FileNode[];
}

interface FileTreeProps {
  readonly label: string;
  readonly nodes: readonly FileNode[];
  /** The ids of the folders that are open. */
  readonly open: readonly string[];
  readonly onOpenChange: (open: readonly string[]) => void;
  /** The id of the chosen file. */
  readonly value: string | undefined;
  readonly onChange: (value: string) => void;
}

interface BranchProps extends Pick<FileTreeProps, 'nodes' | 'open' | 'value'> {
  readonly onToggle: (id: string) => void;
  readonly onPick: (id: string) => void;
}

interface FolderProps {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName | undefined;
  readonly isOpen: boolean;
  readonly onToggle: (id: string) => void;
}

interface FileProps {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName | undefined;
  readonly detail: string | undefined;
  readonly isChosen: boolean;
  readonly onPick: (id: string) => void;
}

/** Lets a long name continue on the next line before ".pdf", not in the middle of it. */
const breakable = (name: string): string => name.replace(/(?=\.[^.]+$)/, '\u200b');

const Folder: FC<FolderProps> = ({ id, name, icon = 'folder', isOpen, onToggle }) => {
  const words = useRoomForWords(110);

  return (
    <Pressable
      role="treeitem"
      aria-label={name}
      aria-expanded={isOpen}
      onPress={() => onToggle(id)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Icon name={icon} variant="tint" />
      <Text weight="semibold" style={words}>
        {name}
      </Text>
      <Icon name={isOpen ? 'up' : 'down'} size={19} />
    </Pressable>
  );
};

const MemoFolder = memo(Folder);

const File: FC<FileProps> = ({ id, name, icon = 'file', detail, isChosen, onPick }) => {
  const words = useRoomForWords(110);
  const { colors } = useTheme();

  return (
    <Pressable
      role="treeitem"
      aria-label={detail === undefined ? name : `${name}, ${detail}`}
      aria-selected={isChosen}
      onPress={() => onPick(id)}
      style={({ pressed }) => [
        styles.row,
        isChosen && { backgroundColor: colors.primary },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} color={isChosen ? 'onPrimary' : 'ink'} />
      <Text color={isChosen ? 'onPrimary' : 'ink'} style={words}>
        {breakable(name)}
      </Text>
      {detail !== undefined && (
        <Text variant="small" color={isChosen ? 'onPrimary' : 'muted'} style={styles.detail}>
          {detail}
        </Text>
      )}
    </Pressable>
  );
};

const MemoFile = memo(File);

const Branch: FC<BranchProps> = ({ nodes, ...tree }) => {
  const { colors } = useTheme();
  const { open, value, onToggle, onPick } = tree;

  return nodes.map(({ id, name, icon, detail, children }) => {
    if (children === undefined) {
      return (
        <MemoFile
          key={id}
          id={id}
          name={name}
          icon={icon}
          detail={detail}
          isChosen={id === value}
          onPick={onPick}
        />
      );
    }
    const isOpen = open.includes(id);
    return (
      <View key={id} style={styles.rows}>
        <MemoFolder id={id} name={name} icon={icon} isOpen={isOpen} onToggle={onToggle} />
        {isOpen && children.length > 0 && (
          <View role="group" style={[styles.rows, styles.inside, { borderColor: colors.tint }]}>
            <Branch {...tree} nodes={children} />
          </View>
        )}
      </View>
    );
  });
};

const FileTree: FC<FileTreeProps> = ({ label, nodes, open, onOpenChange, value, onChange }) => {
  const toggle = useStableHandler((id: string): void => onOpenChange(toggled(open, id)));
  const pick = useStableHandler(onChange);

  return (
    <View role="tree" aria-label={label} style={styles.rows}>
      <Branch nodes={nodes} open={open} value={value} onToggle={toggle} onPick={pick} />
    </View>
  );
};

const styles = StyleSheet.create({
  rows: { gap: gapForRing(0) },
  row: {
    minHeight: 46,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    columnGap: 11,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  detail: { marginStart: 'auto' },
  inside: { borderStartWidth: 2, marginStart: 23, paddingStart: 10 },
  pressed: { opacity: 0.75 },
});

export { FileTree, type FileNode, type FileTreeProps };
