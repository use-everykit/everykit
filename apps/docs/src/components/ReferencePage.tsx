import { Redirect } from 'expo-router';
import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@everykit/ui';

import {
  CATALOG_PAGES,
  pageNamed,
  pagesOf,
  PLATFORMS,
  REPOSITORY,
  type ApiEntry,
  type CatalogGroup,
  type Details,
} from '@/catalog';

import { Article } from './Article';
import { Code } from './Code';
import { LinkRows } from './LinkRows';
import { PageHead } from './PageHead';
import { Preview } from './Preview';
import { PropList } from './PropList';
import { Bullets, Prose, withoutMarks } from './Prose';
import { Section } from './Section';

interface ReferencePageProps {
  readonly group: CatalogGroup;
  readonly slug: string;
  readonly api: Readonly<Record<string, ApiEntry>>;
  readonly examples: Readonly<Record<string, FC>>;
  readonly details: Readonly<Record<string, Details>>;
}

const IS_COMPONENT = /^[A-Z][a-z]/;
const IS_HOOK = /^use[A-Z]/;

const searchTitle = (name: string): string => {
  if (IS_COMPONENT.test(name)) return `${name} for React Native and Expo`;
  return `${name}${IS_HOOK.test(name) ? ' hook' : ''} for React Native`;
};

const inheritedNote = (names: readonly string[]): string =>
  `Takes the props of ${names.map((name) => `\`${name}\``).join(' and ')} from React Native too.`;

const platformLinks = (group: CatalogGroup): string => {
  const isForWatch = group.slug === 'watch';
  const links = PLATFORMS.filter(({ title }) => (title === 'Wear OS') === isForWatch).map(
    ({ title, path }) => `[${title}](${path})`,
  );
  return isForWatch
    ? `${links.join('')}. In a \`WatchFrame\` it also shows on phones and web pages.`
    : `${links.slice(0, -1).join(', ')} and ${links.at(-1) ?? ''}.`;
};

/** The page of one component, hook or helper. */
const ReferencePage: FC<ReferencePageProps> = ({ group, slug, api, examples, details }) => {
  const page = pagesOf(group).find(({ path }) => path.endsWith(`/${slug}`));
  const entry = page && api[page.name];
  if (page === undefined || entry === undefined) return <Redirect href="/components" />;

  const { name, path } = page;
  const { summary } = page.entry;
  const Example = examples[name];
  const { notes = [], related = [], props: texts = {} } = details[name] ?? {};
  const place = CATALOG_PAGES.findIndex((found) => found.path === path);
  const neighbors = [CATALOG_PAGES[place - 1], CATALOG_PAGES[place + 1]];
  const nearby = [
    ...related.map(pageNamed),
    ...neighbors.filter((found) => found !== undefined && !related.includes(found.name)),
  ].filter((found) => found !== undefined);

  const above = [
    { name: 'Components', path: '/components' },
    { name: group.title, path: `/${group.slug}` },
  ];
  const devices =
    group.slug === 'watch' ? 'Wear OS' : 'Android, iOS, web, Windows, Linux, Mac and TV';

  return (
    <Article title={name} summary={summary} above={above}>
      <PageHead
        title={searchTitle(name)}
        description={`${withoutMarks(summary)} Example, types and notes for ${devices}.`}
        path={path}
        crumbs={[...above, { name, path }]}
      />
      <Section title="Example">
        {Example !== undefined && (
          <Preview name={name}>
            <Example />
          </Preview>
        )}
        <Code title={`${name}.tsx`}>{entry.example}</Code>
      </Section>
      {notes.length > 0 && (
        <Section title="Good to know">
          <Bullets items={notes} />
        </Section>
      )}
      {entry.signature !== undefined && (
        <Section title="Type">
          <Code title={name}>{entry.signature}</Code>
        </Section>
      )}
      {(entry.props.length > 0 || entry.inherits.length > 0) && (
        <Section title="Props">
          {entry.props.length > 0 && <PropList props={entry.props} texts={texts} />}
          {entry.inherits.length > 0 && <Prose>{inheritedNote(entry.inherits)}</Prose>}
        </Section>
      )}
      {entry.types.length > 0 && (
        <Section title="Types">
          <Code title={entry.types.map((type) => type.name).join(', ')}>
            {entry.types.map(({ code }) => code).join('\n\n')}
          </Code>
        </Section>
      )}
      <Section title="Platforms">
        <Prose>{platformLinks(group)}</Prose>
      </Section>
      <View style={styles.end}>
        <Text variant="title" role="heading" aria-level={2}>
          See also
        </Text>
        <LinkRows
          rows={nearby.map((found) => ({
            title: found.name,
            path: found.path,
            summary: found.entry.summary,
          }))}
        />
        <Prose color="muted">{`[Source code](${REPOSITORY}/blob/main/${entry.file})`}</Prose>
      </View>
    </Article>
  );
};

const styles = StyleSheet.create({
  end: { gap: 16 },
});

export { ReferencePage };
