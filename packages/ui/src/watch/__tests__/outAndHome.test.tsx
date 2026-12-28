import { fireEvent, render, screen } from '@testing-library/react-native';
import { type FC, type ReactElement, type ReactNode } from 'react';

import { EverykitProvider } from '../../EverykitProvider';
import { WatchCalendar } from '../WatchCalendar';
import { WatchCall } from '../WatchCall';
import { WatchDeparture } from '../WatchDeparture';
import { WatchFrame } from '../WatchFrame';
import { WatchHome } from '../WatchHome';
import { WatchKeypad } from '../WatchKeypad';
import { WatchPlayer } from '../WatchPlayer';
import { WatchReplies } from '../WatchReplies';
import { WatchStepper } from '../WatchStepper';
import { WatchTasks } from '../WatchTasks';

const nothing = (): void => undefined;

const Framed: FC<{ readonly children: ReactNode }> = ({ children }) => (
  <EverykitProvider locale="en-GB">
    <WatchFrame>{children}</WatchFrame>
  </EverykitProvider>
);

const press = async (name: string | RegExp): Promise<void> => {
  await fireEvent.press(screen.getByRole('button', { name }));
};

describe('WatchStepper', () => {
  it('changes by one step without rounding errors', async () => {
    const onChange = jest.fn<void, [number]>();
    await render(<WatchStepper label="Salt" value={0.7} step={0.1} max={2} onChange={onChange} />, {
      wrapper: Framed,
    });
    await press('Salt, More');
    expect(onChange).toHaveBeenLastCalledWith(0.8);
    await press('Salt, Less');
    expect(onChange).toHaveBeenLastCalledWith(0.6);
  });

  it('stops at both ends', async () => {
    await render(<WatchStepper label="Eggs" value={6} max={6} onChange={nothing} />, {
      wrapper: Framed,
    });
    expect(screen.getByRole('button', { name: 'Eggs, More' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Eggs, Less' })).toBeEnabled();
  });
});

describe('WatchPlayer', () => {
  it('goes up in volume by a twentieth', async () => {
    const onVolumeChange = jest.fn<void, [number]>();
    await render(
      <WatchPlayer
        isPlaying
        title="Low Tide"
        artist="The Harbour Lights"
        volume={0.3}
        onVolumeChange={onVolumeChange}
        onPlayingChange={nothing}
        onPrevious={nothing}
        onNext={nothing}
      />,
      { wrapper: Framed },
    );
    await press('Volume, More');
    expect(onVolumeChange).toHaveBeenLastCalledWith(0.35);
  });
});

describe('WatchKeypad', () => {
  const pad = (value: string, error?: string): ReactElement => (
    <WatchKeypad
      label="Door code"
      value={value}
      error={error}
      onChange={onChange}
      onComplete={onComplete}
    />
  );
  const onChange = jest.fn<void, [string]>();
  const onComplete = jest.fn<void, [string]>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('says when the last digit is there', async () => {
    const { rerender } = await render(pad('25'), { wrapper: Framed });
    await press('8');
    expect(onChange).toHaveBeenLastCalledWith('258');
    expect(onComplete).not.toHaveBeenCalled();

    await rerender(pad('258'));
    await press('0');
    expect(onComplete).toHaveBeenCalledWith('2580');
  });

  it('starts again after a wrong code', async () => {
    await render(pad('1111', 'Wrong code'), { wrapper: Framed });
    expect(screen.getByLabelText('Wrong code')).toBeOnTheScreen();
    await press('2');
    expect(onChange).toHaveBeenLastCalledWith('2');
    await press('Delete the last digit');
    expect(onChange).toHaveBeenLastCalledWith('');
  });
});

describe('WatchCall', () => {
  const call = (answeredAt?: number): ReactElement => (
    <WatchCall
      name="Tomasz"
      detail="Mobile"
      answeredAt={answeredAt}
      onAnswer={onAnswer}
      onHangUp={onHangUp}
      isMuted={false}
      onMutedChange={onMutedChange}
    />
  );
  const onAnswer = jest.fn<void, []>();
  const onHangUp = jest.fn<void, []>();
  const onMutedChange = jest.fn<void, [boolean]>();

  it('can be answered, muted and ended', async () => {
    const { rerender } = await render(call(), { wrapper: Framed });
    await press('Answer');
    expect(onAnswer).toHaveBeenCalledTimes(1);

    await rerender(call(Date.now() - 65_000));
    expect(screen.getByRole('timer')).toHaveTextContent('1:05');
    await press('Mute');
    expect(onMutedChange).toHaveBeenCalledWith(true);
    await press('Hang up');
    expect(onHangUp).toHaveBeenCalledTimes(1);
  });
});

describe('WatchReplies', () => {
  it('sends the whole answer', async () => {
    const onReply = jest.fn<void, [string]>();
    await render(<WatchReplies replies={['On my way', 'No, sorry']} onReply={onReply} />);
    await press('No, sorry');
    expect(onReply).toHaveBeenCalledWith('No, sorry');
  });
});

describe('WatchDeparture', () => {
  it('counts to the time it really leaves', async () => {
    await render(
      <WatchDeparture
        now="14:20"
        departures={[{ id: '1', time: '14:22', expected: '14:31', to: 'Airport', track: '4' }]}
      />,
      { wrapper: Framed },
    );
    expect(screen.getByText('11 min')).toBeOnTheScreen();
    expect(screen.getByText('9 minutes late')).toBeOnTheScreen();
  });

  it('shows the time when it is more than an hour away', async () => {
    await render(
      <WatchDeparture now="14:20" departures={[{ id: '1', time: '15:40', to: 'Airport' }]} />,
      { wrapper: Framed },
    );
    expect(screen.getByText('15:40')).toBeOnTheScreen();
  });
});

describe('WatchCalendar', () => {
  const events = [{ id: 'lunch', title: 'Lunch', from: '12:15', until: '13:30' }];

  it('says how long until the next one, and when none is left', async () => {
    const { rerender } = await render(<WatchCalendar now="11:35" events={events} />, {
      wrapper: Framed,
    });
    expect(screen.getByText('In 40 min')).toBeOnTheScreen();
    await rerender(<WatchCalendar now="12:15" events={events} />);
    expect(screen.getByText('Now')).toBeOnTheScreen();
    await rerender(<WatchCalendar now="13:30" events={events} />);
    expect(screen.getByText('Nothing more today')).toBeOnTheScreen();
  });
});

describe('WatchTasks', () => {
  it('ticks one off and counts it', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(
      <WatchTasks
        tasks={[
          { value: 'bins', label: 'Bins out' },
          { value: 'parcel', label: 'Post the parcel' },
        ]}
        value={['bins']}
        onChange={onChange}
      />,
    );
    expect(screen.getByText('1 of 2')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Post the parcel' }));
    expect(onChange).toHaveBeenLastCalledWith(['bins', 'parcel']);
  });
});

describe('WatchHome', () => {
  it('switches the lights and opens the heating', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    const onHeat = jest.fn<void, [number]>();
    await render(
      <WatchHome
        title="At home"
        lights={[
          { value: 'hall', label: 'Hall' },
          { value: 'porch', label: 'Porch' },
        ]}
        value={['hall']}
        onChange={onChange}
        heating={{ target: 20.5, measured: 18.4, onChange: onHeat }}
      />,
      { wrapper: Framed },
    );
    await fireEvent.press(screen.getByRole('switch', { name: 'Porch' }));
    expect(onChange).toHaveBeenLastCalledWith(['hall', 'porch']);
    await press('All off');
    expect(onChange).toHaveBeenLastCalledWith([]);

    await press(/^Heating/);
    await press('Heating, More');
    expect(onHeat).toHaveBeenCalledWith(21);
    await press('Done');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
