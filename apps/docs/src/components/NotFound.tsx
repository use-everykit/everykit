import { type FC } from 'react';

import { GUIDES } from '@/catalog';

import { Article } from './Article';
import { LinkRows } from './LinkRows';
import { PageHead } from './PageHead';

const SUMMARY = 'The page may have moved, or the address has a typo. Search finds every page.';

/** For addresses that lead nowhere. */
const NotFound: FC = () => (
  <Article title="Page not found" summary={SUMMARY}>
    <PageHead title="Page not found" description={SUMMARY} path="/404" />
    <meta name="robots" content="noindex" />
    <LinkRows
      rows={[
        {
          title: 'All components',
          path: '/components',
          icon: 'grid',
          summary: 'Every component, hook and helper by subject.',
        },
        ...GUIDES.slice(0, 2),
      ]}
    />
  </Article>
);

export { NotFound };
