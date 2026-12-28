import { useContext, useSyncExternalStore, type FC, type ReactNode } from 'react';
import { Platform } from 'react-native';

import { DirectionContext, isRtl, subscribeToDirection, type Direction } from '../theme';
import { DirectionRoot } from './DirectionRoot';

interface PageDirectionProps {
  /** Taken from what is around it, the web page or the phone when left out. */
  readonly direction?: Direction | undefined;
  readonly children: ReactNode;
}

const PageDirection: FC<PageDirectionProps> = ({ direction, children }) => {
  const outer = useContext(DirectionContext);
  // A server does not know the direction of the page.
  const isPageRtl = useSyncExternalStore<boolean>(subscribeToDirection, isRtl, () =>
    Platform.OS === 'web' ? false : isRtl(),
  );

  return (
    <DirectionContext value={direction ?? outer ?? (isPageRtl ? 'rtl' : 'ltr')}>
      <DirectionRoot>{children}</DirectionRoot>
    </DirectionContext>
  );
};

export { PageDirection };
