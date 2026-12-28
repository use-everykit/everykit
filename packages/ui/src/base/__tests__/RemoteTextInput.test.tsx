import './asAppleTv';

import { fireEvent, render, screen } from '@testing-library/react-native';
import { createRef, type RefObject } from 'react';
import { TextInput, type TextInputInstance } from 'react-native';

import { TextField } from '../../fields';
import * as remoteFocus from '../remoteFocus';
import { RemoteTextInput } from '../RemoteTextInput';

const getInput = (field: RefObject<TextInputInstance | null>): TextInputInstance => {
  if (field.current === null) throw new Error('The field is not on the screen');
  return field.current;
};

describe('A text field on an Apple TV', () => {
  it('has the ring of a button while the remote is on it', async () => {
    await render(<TextField label="Name" value="Ana" />);
    await fireEvent(screen.getByLabelText('Name'), 'focus', { nativeEvent: { target: 7 } });
    expect(screen.getByText('Ana')).toBeOnTheScreen();
    expect(screen.getByLabelText('Name').parent).toHaveStyle({ outlineWidth: 3 });

    await fireEvent(screen.getByLabelText('Name'), 'blur');
    expect(screen.getByLabelText('Name').parent).not.toHaveStyle({ outlineWidth: 3 });
  });

  it('shows dots for a password', async () => {
    await render(<TextField label="Password" value="kiln" secureTextEntry />);
    expect(screen.getByText('••••')).toBeOnTheScreen();
    expect(screen.queryByText('kiln')).toBeNull();
  });

  it('shows the example while it is empty', async () => {
    await render(<TextField label="Name" value="" placeholder="First and last" />);
    expect(screen.getByText('First and last')).toBeOnTheScreen();
  });

  it('keeps an email address in its own direction', async () => {
    await render(<TextField label="Email" value="reem@" keyboardType="email-address" />);
    expect(screen.getByText('reem@')).toHaveStyle({ writingDirection: 'ltr' });
  });

  it('cannot be opened while it is disabled', async () => {
    await render(<TextField label="Name" value="Ana" disabled />);
    expect(screen.getByLabelText('Name')).toBeDisabled();
  });

  it('gets the remote from another field, once the keyboard of that one is closed', async () => {
    const giveFocus = jest.spyOn(remoteFocus, 'giveFocus');
    const month = createRef<TextInputInstance>();
    const day = createRef<TextInputInstance>();
    await render(
      <>
        <RemoteTextInput ref={day} aria-label="Day" value="" />
        <RemoteTextInput ref={month} aria-label="Month" value="" />
      </>,
    );
    const open = jest.spyOn(TextInput.State, 'currentlyFocusedInput');
    const close = jest.spyOn(getInput(day), 'blur');
    open.mockReturnValue(getInput(day));
    getInput(month).focus();
    expect(close).toHaveBeenCalledTimes(1);
    expect(giveFocus).not.toHaveBeenCalled();

    open.mockReturnValue(undefined);
    getInput(month).focus();
    expect(giveFocus).toHaveBeenCalledTimes(1);
  });
});
