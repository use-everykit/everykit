import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { HoldButton } from '../HoldButton';

const pass = async (milliseconds: number): Promise<void> => {
  await act(async () => {
    await jest.advanceTimersByTimeAsync(milliseconds);
  });
};

const activate = async (): Promise<void> => {
  await fireEvent(screen.getByRole('button'), 'accessibilityAction', {
    nativeEvent: { actionName: 'activate' },
  });
};

describe('HoldButton', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('waits for the whole time and runs once', async () => {
    const onHold = jest.fn<void, []>();
    await render(<HoldButton onHold={onHold}>Hold to delete</HoldButton>);
    await fireEvent(screen.getByRole('button'), 'pressIn');
    await pass(1400);
    expect(onHold).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Keep holding' })).toBeOnTheScreen();
    await pass(3000);
    expect(onHold).toHaveBeenCalledTimes(1);
  });

  it('starts again after letting go early', async () => {
    const onHold = jest.fn<void, []>();
    await render(<HoldButton onHold={onHold}>Hold to delete</HoldButton>);
    await fireEvent(screen.getByRole('button'), 'pressIn');
    await pass(1000);
    await fireEvent(screen.getByRole('button'), 'pressOut');
    await fireEvent(screen.getByRole('button'), 'pressIn');
    await pass(1000);
    expect(onHold).not.toHaveBeenCalled();
  });

  it('takes a second activation from a screen reader, but only for a while', async () => {
    const onHold = jest.fn<void, []>();
    await render(<HoldButton onHold={onHold}>Hold to delete</HoldButton>);
    await activate();
    expect(screen.getByRole('button', { name: 'Press again to confirm' })).toBeOnTheScreen();
    await pass(6000);
    await activate();
    expect(onHold).not.toHaveBeenCalled();
    await activate();
    expect(onHold).toHaveBeenCalledTimes(1);
  });
});
