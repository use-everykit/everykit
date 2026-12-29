import { usePathname } from 'expo-router';
import { memo, useEffect, useRef, type CSSProperties, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { BUTTON_GAP, Icon, Text, useTheme, type IconName } from '@everykit/ui';

import { GROUPS, GUIDES, pagesOf, PLATFORMS, type CatalogGroup, type GuidePage } from '@/catalog';

import { PageLink } from './PageLink';

interface SiteNavProps {
  /** On a narrow screen, where the list covers the page. */
  readonly isOpen: boolean;
}

interface NavLinkProps {
  readonly title: string;
  readonly path: string;
  readonly isOpen: boolean;
  readonly icon?: IconName;
}

interface NavPartProps {
  readonly title: string;
  readonly pages: readonly GuidePage[];
  readonly pathname: string;
}

interface NavGroupProps {
  readonly group: CatalogGroup;
  readonly pathname: string;
}

/** A real list, which takes no style sheet of React Native. */
const ITEM: CSSProperties = { marginBottom: BUTTON_GAP };

const NavLink: FC<NavLinkProps> = memo(({ title, path, isOpen, icon }) => {
  const { colors } = useTheme();
  const color = isOpen ? 'onTint' : icon === undefined ? 'muted' : 'ink';

  return (
    <li style={ITEM}>
      <PageLink
        href={path}
        isOpen={isOpen}
        style={[
          styles.link,
          icon === undefined && styles.inner,
          isOpen && { backgroundColor: colors.tint },
        ]}
      >
        {icon !== undefined && <Icon name={icon} size={19} color={color} />}
        <Text weight={isOpen ? 'semibold' : 'regular'} color={color} style={styles.title}>
          {title}
        </Text>
      </PageLink>
    </li>
  );
});

NavLink.displayName = 'NavLink';

const NavPart: FC<NavPartProps> = ({ title, pages, pathname }) => (
  <View style={styles.part}>
    <Text variant="label" style={styles.heading}>
      {title}
    </Text>
    <ul>
      {pages.map((page) => (
        <NavLink
          key={page.path}
          title={page.title}
          path={page.path}
          icon={page.icon}
          isOpen={page.path === pathname}
        />
      ))}
    </ul>
  </View>
);

/** Lists its pages while one of them is open. */
const NavGroup: FC<NavGroupProps> = ({ group, pathname }) => {
  const path = `/${group.slug}`;
  const isInside = pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      <NavLink title={group.title} path={path} icon={group.icon} isOpen={pathname === path} />
      {isInside &&
        pagesOf(group).map((page) => (
          <NavLink
            key={page.path}
            title={page.name}
            path={page.path}
            isOpen={page.path === pathname}
          />
        ))}
    </>
  );
};

const SiteNav: FC<SiteNavProps> = ({ isOpen }) => {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    nav.current?.querySelector('[aria-current=page]')?.scrollIntoView({ block: 'nearest' });
  }, [pathname, isOpen]);

  return (
    <nav ref={nav} aria-label="Pages" className="nav" data-open={isOpen}>
      <View style={styles.parts}>
        <NavPart title="Guides" pages={GUIDES} pathname={pathname} />
        <NavPart title="Platforms" pages={PLATFORMS} pathname={pathname} />
        <View style={styles.part}>
          <Text variant="label" style={styles.heading}>
            Components
          </Text>
          <ul>
            <NavLink
              title="All components"
              path="/components"
              icon="grid"
              isOpen={pathname === '/components'}
            />
            {GROUPS.map((group) => (
              <NavGroup key={group.slug} group={group} pathname={pathname} />
            ))}
          </ul>
        </View>
      </View>
    </nav>
  );
};

const styles = StyleSheet.create({
  parts: { gap: 28 },
  part: { gap: 6 },
  heading: { paddingHorizontal: 12 },
  link: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  inner: { minHeight: 34, paddingVertical: 4, paddingStart: 43 },
  title: { flex: 1, fontSize: 16, lineHeight: 22 },
});

export { SiteNav };
