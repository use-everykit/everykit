import { type FC } from 'react';

import { type IconName } from '@everykit/ui';

import { type Translations } from '@/i18n';

interface WatchPageProps {
  /** Missing in a frame on a phone, where there is no page to go back to. */
  readonly onBack?: (() => void) | undefined;
}

interface WatchPage {
  /** At the end of the address, as in /watch/shopping. */
  readonly name: string;
  readonly icon: IconName;
  readonly text: Translations<{ readonly title: string }>;
  readonly Screen: FC<WatchPageProps>;
}

interface WatchSection {
  readonly text: Translations<{ readonly title: string }>;
  readonly pages: readonly WatchPage[];
}

export { type WatchPage, type WatchPageProps, type WatchSection };
