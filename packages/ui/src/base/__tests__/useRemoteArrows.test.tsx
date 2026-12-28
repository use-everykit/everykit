import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { type FC } from 'react';
import { DeviceEventEmitter, Platform, View } from 'react-native';

import { type Direction } from '../place';
import { type OnArrow } from '../useArrows';
import { useRemoteArrows } from '../useRemoteArrows';

interface HandleProps {
  readonly onArrow: OnArrow;
  readonly direction?: Direction;
}

const Handle: FC<HandleProps> = ({ onArrow, direction }) => {
  const { keyProps, ring } = useRemoteArrows(onArrow, direction);
  return <View {...keyProps} testID="handle" style={ring} />;
};

const DOWN: number = 0;
const UP: number = 1;

const press = async (eventType: string, eventKeyAction: number = DOWN): Promise<void> =>
  act(() => {
    DeviceEventEmitter.emit('onHWKeyEvent', { eventType, eventKeyAction });
  });

const focus = async (): Promise<void> => {
  await fireEvent(screen.getByTestId('handle'), 'focus', { nativeEvent: { target: 7 } });
};

describe('the arrows of an Android remote', () => {
  beforeEach(() => jest.replaceProperty(Platform, 'OS', 'android'));
  afterEach(() => jest.restoreAllMocks());

  it('count only while the handle has the focus', async () => {
    const onArrow = jest.fn<boolean, [string]>();
    await render(<Handle onArrow={onArrow} />);
    await press('right');
    expect(onArrow).not.toHaveBeenCalled();

    await focus();
    await press('right');
    await press('right', UP);
    expect(onArrow.mock.calls).toEqual([['ArrowRight']]);

    await fireEvent(screen.getByTestId('handle'), 'blur');
    await press('left');
    expect(onArrow).toHaveBeenCalledTimes(1);
  });

  it('leave the other two free, to move on', async () => {
    const onArrow = jest.fn<boolean, [string]>();
    await render(<Handle onArrow={onArrow} direction="column" />);
    await focus();
    await press('left');
    await press('down');

    expect(onArrow.mock.calls).toEqual([['ArrowDown']]);
    expect(screen.getByTestId('handle')).toHaveProp('nextFocusDown', 7);
    expect(screen.getByTestId('handle')).not.toHaveProp('nextFocusLeft');
  });

  it('show where they are', async () => {
    await render(<Handle onArrow={() => true} />);
    expect(screen.getByTestId('handle')).not.toHaveStyle({ outlineWidth: 3 });

    await focus();
    expect(screen.getByTestId('handle')).toHaveStyle({ outlineWidth: 3 });
  });
});

describe('the arrows of an Apple TV remote', () => {
  it('count when they come up, and with a swipe', async () => {
    const onArrow = jest.fn<boolean, [string]>();
    await render(<Handle onArrow={onArrow} />);
    await focus();
    await press('left');
    expect(onArrow).not.toHaveBeenCalled();

    await press('left', UP);
    await press('swipeRight');
    expect(onArrow.mock.calls).toEqual([['ArrowLeft'], ['ArrowRight']]);
  });

  it('repeat while they are held', async () => {
    jest.useFakeTimers();
    const onArrow = jest.fn<boolean, [string]>();
    await render(<Handle onArrow={onArrow} />);
    await focus();
    await press('longRight');
    await act(() => jest.advanceTimersByTime(400));
    await press('longRight', UP);
    await act(() => jest.advanceTimersByTime(400));

    expect(onArrow).toHaveBeenCalledTimes(3);
    jest.useRealTimers();
  });
});
