import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { BUTTON_GAP, Icon, Pressable, Text, useTheme, type IconName } from '@everykit/ui';

interface Folder {
  readonly name: string;
  readonly icon: IconName;
}

const FOLDERS: readonly Folder[] = [
  { name: 'Inbox', icon: 'mail' },
  { name: 'Starred', icon: 'star' },
  { name: 'Receipts', icon: 'file' },
];

const ButtonGapExample: FC = () => {
  const { colors, corners } = useTheme();
  const [open, setOpen] = useState<string>('Inbox');

  return (
    <View role="navigation" aria-label="Folders" style={styles.folders}>
      {FOLDERS.map(({ name, icon }) => {
        const isOpen = name === open;
        return (
          <Pressable
            key={name}
            role="link"
            aria-current={isOpen ? 'page' : undefined}
            onPress={() => setOpen(name)}
            style={[
              styles.folder,
              { borderRadius: corners.outer },
              isOpen && { backgroundColor: colors.tint },
            ]}
          >
            <Icon name={icon} color={isOpen ? 'onTint' : 'ink'} />
            <Text color={isOpen ? 'onTint' : 'ink'}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  folders: { gap: BUTTON_GAP },
  folder: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
  },
});

export { ButtonGapExample };
