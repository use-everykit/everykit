import { useLayoutEffect, useRef } from 'react';
import { Keyboard, Platform, TextInput, type HostInstance } from 'react-native';

/** Android gives a dialog the focus a few frames after it is shown, slow phones later still. */
const FOCUS_DELAY: number = 150;

const isNeeded = Platform.OS === 'android' && !Platform.isTV;

/**
 * For the `onShow` of a dialog. Android ignores the keyboard that a field with `autoFocus` asks for
 * while the dialog does not have the focus yet, so the field has to ask again.
 */
const useDialogKeyboard = (open: boolean): (() => void) => {
  /** On the page below, which may keep a field of its own. */
  const focusedBefore = useRef<HostInstance | null | undefined>(null);

  useLayoutEffect(() => {
    if (isNeeded && open) focusedBefore.current = TextInput.State.currentlyFocusedInput();
  }, [open]);

  return () => {
    if (!isNeeded) return;
    setTimeout(() => {
      const field = TextInput.State.currentlyFocusedInput();
      if (!field || field === focusedBefore.current || Keyboard.isVisible()) return;
      field.blur();
      field.focus();
    }, FOCUS_DELAY);
  };
};

export { useDialogKeyboard };
