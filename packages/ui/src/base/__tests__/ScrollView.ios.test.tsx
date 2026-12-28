import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { createRef } from 'react';
import {
  DeviceEventEmitter,
  TextInput,
  type FocusEvent,
  type ScrollViewInstance,
  type TextInputInstance,
} from 'react-native';

import { ScrollView } from '../ScrollView.ios';

/** Where the keyboard begins on a screen of 800 points. */
const KEYBOARD_TOP: number = 500;

const announceKeyboard = async (event: 'keyboardWillShow' | 'keyboardWillHide'): Promise<void> => {
  await act(() => {
    DeviceEventEmitter.emit(event, {
      endCoordinates: { screenX: 0, screenY: KEYBOARD_TOP, width: 400, height: 300 },
    });
  });
};

/** Renders a page scrolled down by 100, and a field in it that ends at `bottom`. */
const renderPage = async (
  bottom: number,
  onFocus: (event: FocusEvent) => void,
): Promise<jest.SpyInstance> => {
  const view = createRef<ScrollViewInstance>();
  const field = createRef<TextInputInstance>();
  await render(
    <ScrollView ref={view} automaticallyAdjustKeyboardInsets onFocus={onFocus}>
      <TextInput ref={field} testID="field" />
    </ScrollView>,
  );
  if (!view.current || !field.current) throw new Error('The page did not render');
  Object.defineProperty(view.current, 'scrollTop', { value: 100 });
  Object.defineProperty(field.current, 'getBoundingClientRect', { value: () => ({ bottom }) });
  jest.spyOn(TextInput.State, 'currentlyFocusedInput').mockReturnValue(field.current);
  return jest.spyOn(view.current, 'scrollTo');
};

describe('ScrollView on iOS', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('keeps the border of a field above the keyboard', async () => {
    const onFocus = jest.fn<void, [FocusEvent]>();
    const scrollTo = await renderPage(KEYBOARD_TOP, onFocus);
    await announceKeyboard('keyboardWillShow');
    await fireEvent(screen.getByTestId('field'), 'focus', {});
    expect(scrollTo).toHaveBeenCalledWith({ y: 114 });
    expect(onFocus).toHaveBeenCalledTimes(1);
  });

  it('stays where it is for a field that is far enough up', async () => {
    const scrollTo = await renderPage(KEYBOARD_TOP - 20, jest.fn<void, [FocusEvent]>());
    await announceKeyboard('keyboardWillShow');
    await fireEvent(screen.getByTestId('field'), 'focus', {});
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('stays where it is once the keyboard has gone', async () => {
    const scrollTo = await renderPage(KEYBOARD_TOP, jest.fn<void, [FocusEvent]>());
    await announceKeyboard('keyboardWillShow');
    await announceKeyboard('keyboardWillHide');
    await fireEvent(screen.getByTestId('field'), 'focus', {});
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
