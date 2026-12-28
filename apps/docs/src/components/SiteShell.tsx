import { usePathname } from 'expo-router';
import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { IconButton, Text } from '@everykit/ui';

import { addressOf } from '@/catalog';
import { setScheme, useScheme } from '@/theme';

import { PageLink } from './PageLink';
import { SiteFooter } from './SiteFooter';
import { SiteNav } from './SiteNav';
import { SiteSearch } from './SiteSearch';
import { useLinkRouting } from './useLinkRouting';
import { usePageScroll } from './usePageScroll';

import './site.css';

interface SiteShellProps {
  readonly children: ReactNode;
}

const SchemeButton: FC = () => {
  const isDark = useScheme() === 'dark';

  return (
    <IconButton
      icon={isDark ? 'sun' : 'moon'}
      label={isDark ? 'Light colors' : 'Dark colors'}
      variant="plain"
      size="small"
      onPress={() => setScheme(isDark ? 'light' : 'dark')}
    />
  );
};

const SiteShell: FC<SiteShellProps> = ({ children }) => {
  const pathname = usePathname();
  // Remembers the page it was opened on, so that it closes by itself on the next one.
  const [menuPath, setMenuPath] = useState<string>();
  const isMenuOpen = menuPath === pathname;
  usePageScroll(pathname);
  useLinkRouting();

  return (
    <>
      <a href="#page" className="skip">
        Skip to the content
      </a>
      <header className="header">
        <div className="bar">
          <div className="menu-button">
            <IconButton
              icon={isMenuOpen ? 'x' : 'list'}
              label={isMenuOpen ? 'Close the list of pages' : 'List of pages'}
              variant="plain"
              size="small"
              aria-expanded={isMenuOpen}
              onPress={() => setMenuPath(isMenuOpen ? undefined : pathname)}
            />
          </div>
          <PageLink href="/" style={styles.logo}>
            <img src={addressOf('/favicon.svg')} alt="" width={30} height={30} />
            <Text weight="semibold" style={styles.name}>
              Everykit
            </Text>
          </PageLink>
          <div className="bar-search">
            <SiteSearch />
          </div>
          <SchemeButton />
        </div>
      </header>
      <div className="site" data-wide={pathname === '/'}>
        <SiteNav isOpen={isMenuOpen} />
        <div className="page">
          <main id="page" tabIndex={-1} className="main">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
};

const styles = StyleSheet.create({
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10, padding: 6 },
  name: { fontSize: 20, lineHeight: 26 },
});

export { SiteShell };
