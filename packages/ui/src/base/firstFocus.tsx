import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type FC,
  type ReactNode,
  type RefObject,
} from 'react';
import { Platform, type HostInstance } from 'react-native';

import { giveFocus } from './remoteFocus';

interface FirstFocusProps {
  readonly children: ReactNode;
}

const FirstFocusContext = createContext<RefObject<boolean> | null>(null);

/** Goes around what opens over a page. The first thing in it that is chosen gets the focus of a remote. */
const FirstFocus: FC<FirstFocusProps> = ({ children }) => {
  const isFreeRef = useRef<boolean>(true);

  // Runs after the effects of what is inside, and keeps later arrivals from taking the focus.
  useEffect(() => {
    isFreeRef.current = false;
  }, []);

  return <FirstFocusContext value={isFreeRef}>{children}</FirstFocusContext>;
};

const useFirstFocus = (node: RefObject<HostInstance | null>, isChosen: boolean): void => {
  const isFreeRef = useContext(FirstFocusContext);

  useEffect(() => {
    if (!Platform.isTV || !isChosen || isFreeRef?.current !== true) return;
    isFreeRef.current = false;
    giveFocus(node.current);
  }, [node, isChosen, isFreeRef]);
};

export { FirstFocus, useFirstFocus };
