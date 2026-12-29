import { usePathname, useRouter } from 'expo-router';
import { memo, type FC } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BUTTON_GAP,
  FocusArea,
  Icon,
  Pressable,
  ScrollView,
  Text,
  useTheme,
  type IconName,
} from '@everykit/ui';

import { homeText, useText } from '@/i18n';

import { GALLERY_PAGES } from './galleryPages';

interface PageLinkProps {
  readonly icon: IconName;
  readonly title: string;
  readonly path: string;
  readonly isOpen: boolean;
}

const PageLink: FC<PageLinkProps> = memo(({ icon, title, path, isOpen }) => {
  const router = useRouter();
  const { colors } = useTheme();
  const color = isOpen ? 'onTint' : 'ink';

  return (
    <Pressable
      role="link"
      aria-current={isOpen ? 'page' : undefined}
      onPress={() => {
        if (!isOpen) router.push(path, { dangerouslySingular: true });
      }}
      style={[styles.link, isOpen && { backgroundColor: colors.tint }]}
    >
      <Icon name={icon} size={21} color={color} />
      <Text
        variant="label"
        weight={isOpen ? 'semibold' : 'regular'}
        color={color}
        style={styles.title}
      >
        {title}
      </Text>
    </Pressable>
  );
});

PageLink.displayName = 'PageLink';

/** The list of pages, which stays beside the open one on a wide window. */
const SidePages: FC = () => {
  const { colors } = useTheme();
  const text = useText(homeText);
  const { top, bottom } = useSafeAreaInsets();
  const pathname = usePathname();
  // A TV has nothing in the corner that the list could scroll under.
  const edge = Platform.isTV ? 0 : top;

  return (
    <FocusArea
      role="navigation"
      aria-label="Everykit"
      style={[styles.side, { paddingTop: edge, backgroundColor: colors.surface }]}
    >
      <ScrollView
        contentContainerStyle={[
          styles.links,
          { paddingTop: top - edge + 16, paddingBottom: bottom + 16 },
        ]}
      >
        <Text variant="heading" style={styles.name}>
          Everykit
        </Text>
        <PageLink icon="palette" title={text.look} path="/" isOpen={pathname === '/'} />
        {GALLERY_PAGES.map(({ icon, name }) => (
          <PageLink
            key={name}
            icon={icon}
            title={text.pages[name]}
            path={`/${name}`}
            isOpen={pathname === `/${name}`}
          />
        ))}
      </ScrollView>
    </FocusArea>
  );
};

const styles = StyleSheet.create({
  side: { width: 272 },
  links: { gap: BUTTON_GAP, paddingHorizontal: 12 },
  name: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingBottom: 12 },
  link: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  title: { flex: 1 },
});

export { SidePages };
