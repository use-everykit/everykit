import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

/** Keeps the pages around something that is dragged still. */
interface ScrollHold {
  readonly hold: () => void;
  /** Lets the pages scroll again after a number of milliseconds, unless they are held once more. */
  readonly release: (delay?: number) => void;
}

interface HeldScroll {
  readonly isHeld: boolean;
  readonly scrollHold: ScrollHold;
}

const NO_HOLD: ScrollHold = {
  hold: () => undefined,
  release: () => undefined,
};

/**
 * Only phones need it. A page there takes over any touch that moves up or down, even when
 * something in the page has asked for the touch.
 */
const ScrollHoldContext = createContext<ScrollHold>(NO_HOLD);

const useScrollHold = (): ScrollHold => useContext(ScrollHoldContext);

/** For the scroll view itself. It passes a hold on to the scroll view around it. */
const useHeldScroll = (): HeldScroll => {
  const around = useScrollHold();
  const [isHeld, setIsHeld] = useState<boolean>(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => (): void => clearTimeout(timer.current), []);

  const scrollHold = useMemo<ScrollHold>(
    () => ({
      hold: (): void => {
        clearTimeout(timer.current);
        setIsHeld(true);
        around.hold();
      },
      release: (delay = 0): void => {
        clearTimeout(timer.current);
        if (delay === 0) setIsHeld(false);
        else timer.current = setTimeout(() => setIsHeld(false), delay);
        around.release(delay);
      },
    }),
    [around],
  );

  return { isHeld, scrollHold };
};

export { ScrollHoldContext, useHeldScroll, useScrollHold, type ScrollHold };
