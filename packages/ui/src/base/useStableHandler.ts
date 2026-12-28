import { useCallback, useLayoutEffect, useRef } from 'react';

/** Stays the same function while the handler changes, so that memoized rows do not render again. */
const useStableHandler = <Args extends readonly unknown[]>(
  handler: (...args: Args) => void,
): ((...args: Args) => void) => {
  const latest = useRef<(...args: Args) => void>(handler);
  useLayoutEffect(() => {
    latest.current = handler;
  });
  return useCallback<(...args: Args) => void>((...args) => latest.current(...args), []);
};

export { useStableHandler };
