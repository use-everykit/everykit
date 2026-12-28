import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { createRef, useImperativeHandle, type FC } from 'react';
import { DeviceEventEmitter, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';

import { useScrollHold, type ScrollHold } from '../ScrollHold';
import { ScrollView } from '../ScrollView.android';

/** Where the keyboard begins on a screen of 800 points. */
const KEYBOARD_TOP: number = 500;

const showKeyboard = async (): Promise<void> => {
  await act(() => {
    DeviceEventEmitter.emit('keyboardDidShow', {
      endCoordinates: { screenX: 0, screenY: KEYBOARD_TOP, width: 400, height: 300 },
    });
  });
};

describe('ScrollView on Android', () => {
  it('ends above the keyboard, and takes the room back afterwards', async () => {
    const view = createRef<ScrollViewInstance>();
    await render(<ScrollView ref={view} testID="page" automaticallyAdjustKeyboardInsets />);
    if (!view.current) throw new Error('The page has no scroll view');
    jest
      .spyOn(view.current, 'measureInWindow')
      .mockImplementation((onMeasured) => onMeasured(0, 100, 400, 700));

    await showKeyboard();
    expect(screen.getByTestId('page')).toHaveStyle({ marginBottom: 300 });

    await act(() => {
      DeviceEventEmitter.emit('keyboardDidHide', {});
    });
    expect(screen.getByTestId('page')).not.toHaveStyle({ marginBottom: 300 });
  });

  it('leaves the page alone unless asked', async () => {
    const onLayout = jest.fn<void, [LayoutChangeEvent]>();
    await render(<ScrollView testID="page" onLayout={onLayout} />);

    await showKeyboard();
    await fireEvent(screen.getByTestId('page'), 'layout', {});
    expect(onLayout).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('page')).not.toHaveStyle({ marginBottom: 300 });
  });

  it('stays still from the first stroke of a drawing until a moment after the last', async () => {
    jest.useFakeTimers();
    const held = createRef<ScrollHold>();
    const Drawing: FC = () => {
      const scrollHold = useScrollHold();
      useImperativeHandle(held, () => scrollHold);
      return null;
    };
    await render(
      <ScrollView testID="page">
        <Drawing />
      </ScrollView>,
    );
    const page = screen.getByTestId('page');

    await act(() => held.current?.hold());
    await act(() => held.current?.release());
    await act(() => jest.advanceTimersByTime(400));
    await act(() => held.current?.hold());
    await act(() => jest.advanceTimersByTime(2000));
    expect(page.props['scrollEnabled']).toBe(false);

    await act(() => held.current?.release());
    await act(() => jest.advanceTimersByTime(700));
    expect(page.props['scrollEnabled']).toBe(true);
    jest.useRealTimers();
  });
});
