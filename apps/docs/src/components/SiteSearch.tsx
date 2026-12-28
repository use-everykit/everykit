import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { CommandSearch, Icon, Pressable, Text, useTheme, type Command } from '@everykit/ui';

import { CATALOG_PAGES, GUIDES, PLATFORMS } from '@/catalog';

const LABEL = 'Search the docs';

const SiteSearch: FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const commands = useMemo<readonly Command[]>(
    () => [
      ...[...GUIDES, ...PLATFORMS].map(({ title, path, icon, keywords }) => ({
        label: title,
        icon,
        keywords,
        onPress: (): void => router.push(path),
      })),
      ...CATALOG_PAGES.map(({ name, path, entry, group }) => ({
        label: name,
        icon: group.icon,
        // Splits the name as well, so that "sheet" finds FilterSheet.
        keywords: `${name.replace(/([a-z])([A-Z])/g, '$1 $2')} ${entry.keywords} ${group.title}`,
        onPress: (): void => router.push(path),
      })),
    ],
    [router],
  );

  useEffect((): (() => void) => {
    const open = (event: KeyboardEvent): void => {
      const isTyping =
        event.target instanceof HTMLElement && event.target.closest('input, textarea') !== null;
      const isShortcut = event.key === 'k' && (event.metaKey || event.ctrlKey);
      if (!isShortcut && (event.key !== '/' || isTyping)) return;
      event.preventDefault();
      setIsOpen(true);
    };
    document.addEventListener('keydown', open);
    return (): void => document.removeEventListener('keydown', open);
  }, []);

  return (
    <>
      <Pressable
        role="button"
        aria-label={LABEL}
        onPress={() => setIsOpen(true)}
        style={[styles.button, { backgroundColor: colors.surface }]}
      >
        <Icon name="search" size={20} color="muted" />
        <Text color="muted" numberOfLines={1} style={styles.text}>
          Search
        </Text>
      </Pressable>
      <CommandSearch
        open={isOpen}
        onClose={() => setIsOpen(false)}
        commands={commands}
        placeholder={LABEL}
      />
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    flexGrow: 1,
    maxWidth: 300,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  text: { flex: 1, fontSize: 16 },
});

export { SiteSearch };
