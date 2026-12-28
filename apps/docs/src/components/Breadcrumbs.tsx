import { type FC } from 'react';

import { type Crumb } from './PageHead';
import { Prose } from './Prose';

interface BreadcrumbsProps {
  /** The pages above this one, from the top down. */
  readonly pages: readonly Crumb[];
}

const Breadcrumbs: FC<BreadcrumbsProps> = ({ pages }) => (
  <nav aria-label="Breadcrumb">
    <Prose color="muted">{pages.map(({ name, path }) => `[${name}](${path})`).join(' / ')}</Prose>
  </nav>
);

export { Breadcrumbs, type BreadcrumbsProps };
