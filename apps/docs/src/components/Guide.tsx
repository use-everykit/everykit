import { type FC, type ReactNode } from 'react';

import { GUIDES, PLATFORMS } from '@/catalog';

import { Article } from './Article';
import { LinkRows, type LinkRow } from './LinkRows';
import { PageHead } from './PageHead';
import { Section } from './Section';

interface GuideProps {
  readonly path: string;
  readonly children: ReactNode;
}

const PAGES = [...GUIDES, ...PLATFORMS];

/** Where the guides end. */
const REFERENCE: LinkRow = {
  title: 'All components',
  path: '/components',
  icon: 'grid',
  summary: 'Every component, hook and helper by subject.',
};

/** A page of text, with its title from the catalog and the next pages below. */
const Guide: FC<GuideProps> = ({ path, children }) => {
  const at = PAGES.findIndex((page) => page.path === path);
  const page = PAGES[at];
  if (page === undefined) throw new Error(`The catalog has no guide at ${path}`);

  return (
    <Article title={page.title} summary={page.summary}>
      <PageHead
        title={page.searchTitle}
        description={page.summary}
        path={path}
        crumbs={[{ name: page.title, path }]}
      />
      {children}
      <Section title="Read next">
        <LinkRows rows={[...PAGES, REFERENCE].slice(at + 1, at + 3)} />
      </Section>
    </Article>
  );
};

export { Guide };
