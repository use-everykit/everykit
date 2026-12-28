import './asAppleTv';

import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { type ReactElement } from 'react';
import { DeviceEventEmitter, findNodeHandle } from 'react-native';

import { Button } from '../../actions';
import { RangeSlider, Slider } from '../../choices';
import { LightImage } from '../../media';
import { Hint, ToastProvider, useToast, WhatIsNew } from '../../overlays';
import { ThemeProvider } from '../../theme';
import { WatchDialog, WatchFrame, WatchTimePicker } from '../../watch';
import * as remoteFocus from '../remoteFocus';

jest.mock('react-native/Libraries/ReactNative/RendererProxy', () => ({
  ...jest.requireActual<{ readonly findNodeHandle: unknown }>(
    'react-native/Libraries/ReactNative/RendererProxy',
  ),
  findNodeHandle: jest.fn<number | null, [unknown]>((view) => (view === null ? null : 7)),
}));

const renderInTheme = async (element: ReactElement): Promise<void> => {
  await render(<ThemeProvider>{element}</ThemeProvider>);
};

const RemoveButton = (): ReactElement => {
  const showToast = useToast();
  return (
    <Button
      onPress={() => showToast('Jug removed', { action: 'Undo', onAction: jest.fn<void, []>() })}
    >
      Remove
    </Button>
  );
};

describe('With a remote', () => {
  it('starts the news on the button that leads on', async () => {
    await renderInTheme(
      <WhatIsNew
        open
        onClose={jest.fn<void, []>()}
        version="8.2"
        title="Your season"
        message="Every match"
        action="See it"
        onAction={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByRole('button', { name: 'See it' })).toHaveProp('hasTVPreferredFocus', true);
  });

  it('puts the focus on a hint and closes it with a press', async () => {
    await renderInTheme(
      <Hint label="About the glaze" text="Hold a photo">
        <></>
      </Hint>,
    );
    await fireEvent.press(screen.getByLabelText('About the glaze'));
    await fireEvent.press(screen.getByText('Hold a photo'));
    expect(screen.queryByText('Hold a photo')).toBeNull();
  });

  it('puts the focus on what a toast offers', async () => {
    await renderInTheme(
      <ToastProvider>
        <RemoveButton />
      </ToastProvider>,
    );
    await fireEvent.press(screen.getByText('Remove'));
    expect(screen.getByRole('button', { name: 'Undo' })).toHaveProp('hasTVPreferredFocus', true);
  });

  it('keeps a photo within reach while it loads and after', async () => {
    await renderInTheme(
      <LightImage source={{ uri: 'https://example.com/fjord.jpg' }} label="Fjord" waits />,
    );
    await fireEvent.press(screen.getByText('Fjord'));
    expect(screen.getByRole('button')).toBeOnTheScreen();

    await fireEvent(screen.getByLabelText('Fjord'), 'load');
    expect(screen.getByRole('button')).toBeOnTheScreen();
    expect(screen.queryByText('Fjord')).toBeNull();
  });

  it('leads from the first thumb of a range down to the second, and back up', async () => {
    await renderInTheme(
      <RangeSlider label="Price" value={[20, 65]} onChange={jest.fn<void, [unknown]>()} />,
    );
    expect(findNodeHandle).toHaveBeenCalled();
    const [first, second] = screen.getAllByRole('slider');
    expect(first).toHaveProp('nextFocusDown', 7);
    expect(second).toHaveProp('nextFocusUp', 7);
  });

  it('passes a disabled slider, which would keep the arrows across', async () => {
    const onChange = jest.fn<void, [number]>();
    await renderInTheme(<Slider label="Volume" value={60} onChange={onChange} />);
    expect(screen.getByRole('slider')).toHaveProp('trapFocusLeft', true);

    await screen.rerender(
      <ThemeProvider>
        <Slider label="Volume" value={60} disabled onChange={onChange} />
      </ThemeProvider>,
    );
    expect(screen.getByRole('slider')).not.toHaveProp('trapFocusLeft');
    expect(screen.getByRole('slider')).not.toHaveProp('isTVSelectable');
  });

  it('goes to the first button of what opens in a drawn watch', async () => {
    const giveFocus = jest.spyOn(remoteFocus, 'giveFocus');
    await renderInTheme(
      <WatchFrame>
        <WatchDialog
          open
          title="Stop the run?"
          onClose={jest.fn<void, []>()}
          onConfirm={jest.fn<void, []>()}
        />
      </WatchFrame>,
    );
    expect(giveFocus).toHaveBeenCalledTimes(1);
  });

  it('turns the hours of a watch with the arrows and goes on with a press', async () => {
    const giveFocus = jest.spyOn(remoteFocus, 'giveFocus').mockClear();
    const onChange = jest.fn<void, [string]>();
    await renderInTheme(
      <WatchTimePicker
        label="Alarm"
        value="06:45"
        onChange={onChange}
        onDone={jest.fn<void, []>()}
      />,
    );
    const hours = screen.getByRole('slider', { name: 'Hours' });
    await fireEvent(hours, 'focus', { nativeEvent: { target: 7 } });
    await act(() => {
      DeviceEventEmitter.emit('onHWKeyEvent', { eventType: 'down', eventKeyAction: 1 });
    });
    expect(onChange).toHaveBeenLastCalledWith('07:45');

    expect(giveFocus).toHaveBeenCalledTimes(1);
    await fireEvent.press(hours);
    expect(giveFocus).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
