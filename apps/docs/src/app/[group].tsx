import { Redirect, useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { GROUPS, pagesOf } from '@/catalog';
import { Article, LinkRows, PageHead } from '@/components';

interface GroupParams {
  readonly group: string;
}

const COMPONENTS = { name: 'Components', path: '/components' };

const generateStaticParams = (): readonly GroupParams[] =>
  GROUPS.map(({ slug }) => ({ group: slug }));

const GroupScreen: FC = () => {
  const { group: slug } = useLocalSearchParams<{ group: string }>();
  const group = GROUPS.find((candidate) => candidate.slug === slug);
  if (group === undefined) return <Redirect href="/components" />;

  const { title, summary } = group;
  const pages = pagesOf(group);
  const kind = slug === 'hooks' || slug === 'helpers' ? slug : 'components';

  return (
    <Article title={title} summary={summary} above={[COMPONENTS]}>
      <PageHead
        title={`${title} for React Native and Expo`}
        description={`${summary} ${pages.length} ${kind} with live examples, code and types.`}
        path={`/${slug}`}
        crumbs={[COMPONENTS, { name: title, path: `/${slug}` }]}
      />
      <LinkRows
        rows={pages.map(({ name, path, entry }) => ({
          title: name,
          path,
          summary: entry.summary,
        }))}
      />
    </Article>
  );
};

export { generateStaticParams, GroupScreen as default };
