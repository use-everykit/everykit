import { useLayoutEffect } from 'react';
import { Platform, type HostInstance } from 'react-native';

/** A method of react-native-tvos that React Native's types leave out. */
interface RemoteView {
  readonly requestTVFocus: () => void;
}

/** What the remote was on last. There is one remote, so one place to keep it is enough. */
const last: { view: HostInstance | null } = { view: null };

const isRemoteView = (view: HostInstance): view is HostInstance & RemoteView =>
  'requestTVFocus' in view;

const giveFocus = (view: HostInstance | null): void => {
  if (view === null) return;
  if (isRemoteView(view)) view.requestTVFocus();
  else view.focus();
};

/** The old architecture gives a number, which cannot be asked to take the focus. */
const rememberFocus = (view: HostInstance | number): void => {
  if (typeof view !== 'number') last.view = view;
};

/**
 * For something that takes the focus of a remote when it appears. Puts it back when it goes, where
 * a TV would start at the top of the screen again.
 */
const useBorrowedFocus = (): void => {
  useLayoutEffect(() => {
    if (!Platform.isTV) return undefined;
    const lender = last.view;
    return (): void => {
      if (last.view !== lender) giveFocus(lender);
    };
  }, []);
};

export { giveFocus, rememberFocus, useBorrowedFocus };
