import './asAndroid';

import { render, renderHook } from '@testing-library/react-native';
import { createRef } from 'react';
import { Keyboard, TextInput, type TextInputInstance } from 'react-native';

import { useDialogKeyboard } from '../useDialogKeyboard';

interface FocusCalls {
  readonly calls: readonly string[];
}

/** A focused field that writes down what it is told. */
const focusField = async (): Promise<FocusCalls> => {
  const input = createRef<TextInputInstance>();
  await render(<TextInput ref={input} />);
  const field = input.current;
  if (!field) throw new Error('There is no field');

  const calls: string[] = [];
  jest.spyOn(field, 'blur').mockImplementation(() => void calls.push('blur'));
  jest.spyOn(field, 'focus').mockImplementation(() => void calls.push('focus'));
  jest.spyOn(TextInput.State, 'currentlyFocusedInput').mockReturnValue(field);
  return { calls };
};

describe('useDialogKeyboard', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('asks again for the keyboard of a field in the dialog', async () => {
    const { result } = await renderHook(() => useDialogKeyboard(true));
    const field = await focusField();

    result.current();
    expect(field.calls).toEqual([]);
    jest.runAllTimers();
    expect(field.calls).toEqual(['blur', 'focus']);
  });

  it('does nothing when the keyboard is there', async () => {
    const { result } = await renderHook(() => useDialogKeyboard(true));
    const field = await focusField();
    jest.spyOn(Keyboard, 'isVisible').mockReturnValue(true);

    result.current();
    jest.runAllTimers();
    expect(field.calls).toEqual([]);
  });

  it('leaves a field on the page below alone', async () => {
    const field = await focusField();
    const { result } = await renderHook(() => useDialogKeyboard(true));

    result.current();
    jest.runAllTimers();
    expect(field.calls).toEqual([]);
  });
});
