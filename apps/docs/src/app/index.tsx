import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { drawings } from '@everykit/ui';

import { CATALOG_PAGES, GROUPS, GUIDES } from '@/catalog';
import { LinkRows, PageHead, Section } from '@/components';
import { Examples, Hero, Start } from '@/home';

const COMPONENT_COUNT: number = CATALOG_PAGES.filter(({ name }) => /^[A-Z][a-z]/.test(name)).length;
const ICON_COUNT: number = Object.keys(drawings).length;

const DESCRIPTION = `${COMPONENT_COUNT} React Native components and ${ICON_COUNT} icons for Android, iOS, web, Windows, Linux, Mac, TV and watches, with themes, dark mode and right-to-left support.`;

const HomeScreen: FC = () => (
  <View style={styles.page}>
    <PageHead
      title="Everykit: UI components for React Native and Expo"
      description={DESCRIPTION}
      path="/"
    />
    <Hero componentCount={COMPONENT_COUNT} iconCount={ICON_COUNT} />
    <Start />
    <Examples />
    <Section large title="All components by subject">
      <div className="columns">
        {[GROUPS.slice(0, 9), GROUPS.slice(9)].map((groups, index) => (
          <LinkRows
            key={index}
            rows={groups.map(({ title, slug, icon, summary }) => ({
              title,
              path: `/${slug}`,
              icon,
              summary,
            }))}
          />
        ))}
      </div>
    </Section>
    <Section large title="Guides">
      <div className="columns">
        {[GUIDES.slice(0, 6), GUIDES.slice(6)].map((guides, index) => (
          <LinkRows key={index} rows={guides} />
        ))}
      </div>
    </Section>
  </View>
);

const styles = StyleSheet.create({
  page: { gap: 88 },
});

export { HomeScreen as default };
