import { type FC } from 'react';

import { NotFound } from '@/components';

/** Hosts look for a file with this name. The export draws nothing into the one of `+not-found`. */
const NotFoundScreen: FC = () => <NotFound />;

export { NotFoundScreen as default };
