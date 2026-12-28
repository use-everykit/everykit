import { type FC } from 'react';

import { ChangeLog, type Release } from '@everykit/ui';

const RELEASES: readonly Release[] = [
  {
    version: '3.2',
    date: '2027-02-18',
    changes: [
      { kind: 'new', text: 'Share a route with people who do not have the app.' },
      { kind: 'better', text: 'Maps load twice as fast without a signal.' },
      { kind: 'fixed', text: 'The altitude no longer jumps in tunnels.' },
    ],
  },
  {
    version: '3.1.1',
    date: '2027-01-27',
    changes: [{ kind: 'fixed', text: 'Saved routes open again on older phones.' }],
  },
];

const ChangeLogExample: FC = () => <ChangeLog releases={RELEASES} />;

export { ChangeLogExample };
