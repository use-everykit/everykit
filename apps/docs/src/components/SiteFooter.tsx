import { type FC } from 'react';

import { REPOSITORY } from '@/catalog';

import { Prose } from './Prose';

const SiteFooter: FC = () => (
  <footer className="footer">
    <Prose color="muted">
      {`These docs are built with [@everykit/ui](/guides/installation), the same components they describe. [Source code](${REPOSITORY}/tree/main/apps/docs)`}
    </Prose>
  </footer>
);

export { SiteFooter };
