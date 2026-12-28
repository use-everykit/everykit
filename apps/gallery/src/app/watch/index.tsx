import { Redirect } from 'expo-router';
import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { isWatch, Text, WatchFrame } from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, useText, watchHomeText } from '@/i18n';
import { findWatchPage, WATCH_SECTIONS, type WatchPage, type WatchSection } from '@/watch';

interface FramedPageProps {
  readonly page: WatchPage;
  readonly size?: number;
  readonly round?: boolean;
}

/** The size of the larger round watches. */
const LARGE: number = 225;

/** Shown once more on watches of other sizes: a list, and pages that fill the screen. */
const SIZED_PAGES: readonly WatchPage[] = [
  'shopping',
  'run',
  'breathing',
  'hands',
  'music',
  'door',
  'ticket',
  'pay',
]
  .map(findWatchPage)
  .filter((page) => page !== undefined);

const FramedPage: FC<FramedPageProps> = ({ page: { text, Screen }, size, round }) => {
  const { title } = useText(text);

  return (
    <View style={styles.watch}>
      <WatchFrame {...(size !== undefined && { size })} {...(round !== undefined && { round })}>
        <Screen />
      </WatchFrame>
      <Text variant="label">{title}</Text>
    </View>
  );
};

const FramedSection: FC<{ readonly section: WatchSection }> = ({ section: { text, pages } }) => {
  const { title } = useText(text);

  return (
    <Section title={title}>
      <View style={styles.watches}>
        {pages.map((page) => (
          <FramedPage key={page.name} page={page} />
        ))}
      </View>
    </Section>
  );
};

const WatchScreen: FC = () => {
  const title = useText(homeText).pages.watch;
  const text = useText(watchHomeText);

  if (isWatch) return <Redirect href="/" />;

  return (
    <Page title={title}>
      {WATCH_SECTIONS.map((section, index) => (
        <FramedSection key={index} section={section} />
      ))}
      <Section title={text.larger}>
        <View style={styles.watches}>
          {SIZED_PAGES.map((page) => (
            <FramedPage key={page.name} page={page} size={LARGE} />
          ))}
        </View>
      </Section>
      <Section title={text.square}>
        <View style={styles.watches}>
          {SIZED_PAGES.map((page) => (
            <FramedPage key={page.name} page={page} round={false} />
          ))}
        </View>
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  watches: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 24 },
  watch: { alignItems: 'center', gap: 8 },
});

export { WatchScreen as default };
