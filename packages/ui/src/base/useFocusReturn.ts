import { useLayoutEffect } from 'react';
import { Platform } from 'react-native';

/** Closing a modal puts the keyboard back on what opened it. Phones do that by themselves. */
const useFocusReturn = (open: boolean): void => {
  // Runs before the modal takes the focus.
  useLayoutEffect(() => {
    if (!open || Platform.OS !== 'web') return undefined;
    const opener = document.activeElement;
    return (): void => {
      setTimeout(() => {
        const isLost = document.activeElement === document.body;
        if (isLost && opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      });
    };
  }, [open]);
};

export { useFocusReturn };
