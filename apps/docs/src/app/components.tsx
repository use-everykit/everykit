import { type FC } from 'react';

import { GROUPS, pagesOf } from '@/catalog';
import { Article, LinkRows, PageHead, Section } from '@/components';

const TITLE = 'All components';
const SUMMARY = 'Every component, hook and helper of Everykit, sorted by what it is for.';

const ComponentsScreen: FC = () => (
  <Article title={TITLE} summary={SUMMARY}>
    <PageHead
      title="All React Native components"
      description={SUMMARY}
      path="/components"
      crumbs={[{ name: TITLE, path: '/components' }]}
    />
    {GROUPS.map((group) => (
      <Section key={group.slug} title={group.title}>
        <LinkRows
          rows={pagesOf(group).map(({ name, path, entry }) => ({
            title: name,
            path,
            summary: entry.summary,
          }))}
        />
      </Section>
    ))}
  </Article>
);

export { ComponentsScreen as default };
