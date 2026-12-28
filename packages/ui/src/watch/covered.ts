import { createContext } from 'react';

interface Covered {
  /** Whether another page lies over this one. */
  readonly isCovered: boolean;
  readonly setIsCovered: (isCovered: boolean) => void;
}

/** What opens in a drawn watch lies over its page, which would still take a remote or the Tab key. */
const CoveredContext = createContext<Covered | null>(null);

export { CoveredContext, type Covered };
