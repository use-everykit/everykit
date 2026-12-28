import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';
import { AppState } from 'react-native';

import { type BreathStep } from '../breathing';
import { type StopwatchTime } from '../laps';
import { type RunningTime } from '../runningTime';
import { WatchBreathing } from '../WatchBreathing';
import { WatchFace } from '../WatchFace';
import { WatchHeartRate } from '../WatchHeartRate';
import { WatchSleep } from '../WatchSleep';
import { WatchStopwatch } from '../WatchStopwatch';
import { WatchTimePicker } from '../WatchTimePicker';
import { WatchTimer, type TimerTime } from '../WatchTimer';
import { WatchWorkout } from '../WatchWorkout';

const NOON: number = new Date(2027, 2, 9, 12, 0).getTime();

const press = async (name: string): Promise<void> => {
  await fireEvent.press(screen.getByRole('button', { name }));
};

const pass = async (seconds: number): Promise<void> => {
  await act(() => jest.advanceTimersByTime(seconds * 1000));
};

interface KitchenProps {
  readonly start: TimerTime;
  readonly onFinish: () => void;
}

const Kitchen: FC<KitchenProps> = ({ start, onFinish }) => {
  const [time, setTime] = useState<TimerTime>(start);
  return (
    <WatchTimer
      label="Rice"
      value={time}
      onChange={setTime}
      onFinish={onFinish}
      onClose={() => undefined}
    />
  );
};

const Track: FC = () => {
  const [time, setTime] = useState<StopwatchTime>({ passed: 0, laps: [] });
  return <WatchStopwatch value={time} onChange={setTime} />;
};

const Calm: FC<{ readonly onStep: (step: BreathStep) => void }> = ({ onStep }) => {
  const [time, setTime] = useState<RunningTime>({ passed: 0 });
  return (
    <WatchBreathing
      pace={{ in: 2, out: 3 }}
      count={2}
      value={time}
      onChange={setTime}
      onStep={onStep}
    />
  );
};

beforeEach(() => {
  jest.useFakeTimers({ now: NOON });
});

afterEach(() => {
  jest.useRealTimers();
});

describe('WatchTimer', () => {
  it('is right again as soon as the watch wakes up', async () => {
    const onFinish = jest.fn<void, []>();
    await render(
      <Kitchen start={{ length: 600, passed: 0, startedAt: NOON }} onFinish={onFinish} />,
    );
    await pass(5);
    expect(screen.getByText('9:55')).toBeOnTheScreen();

    jest.setSystemTime(NOON + 300_000);
    const wake = jest.mocked(AppState.addEventListener).mock.calls.at(-1)?.[1];
    await act(() => wake?.('active'));
    expect(screen.getByText('5:00')).toBeOnTheScreen();
    expect(onFinish).not.toHaveBeenCalled();
  });

  it('stops looking at the clock once the time is up', async () => {
    const setTimer = jest.spyOn(globalThis, 'setInterval');
    const clearTimer = jest.spyOn(globalThis, 'clearInterval');
    await render(
      <Kitchen start={{ length: 5, passed: 0, startedAt: NOON }} onFinish={() => undefined} />,
    );
    const [clock] = setTimer.mock.results;
    await pass(4);
    expect(clearTimer).not.toHaveBeenCalledWith(clock?.value);
    await pass(2);
    expect(clearTimer).toHaveBeenCalledWith(clock?.value);
  });

  it('stands still while it is paused', async () => {
    await render(
      <Kitchen start={{ length: 60, passed: 0, startedAt: NOON }} onFinish={() => undefined} />,
    );
    await pass(10);
    await press('Pause');
    await pass(30);
    expect(screen.getByText('0:50')).toBeOnTheScreen();
    await press('Start');
    await pass(5);
    expect(screen.getByText('0:45')).toBeOnTheScreen();
  });

  it('adds a minute, also after the time is up', async () => {
    const onFinish = jest.fn<void, []>();
    await render(
      <Kitchen start={{ length: 60, passed: 0, startedAt: NOON }} onFinish={onFinish} />,
    );
    await press('+1 minute');
    expect(screen.getByText('2:00')).toBeOnTheScreen();
    await pass(125);
    expect(screen.getByText('0:00')).toBeOnTheScreen();
    expect(onFinish).toHaveBeenCalledTimes(1);

    await press('+1 minute');
    expect(screen.getByText('1:00')).toBeOnTheScreen();
    await pass(61);
    expect(onFinish).toHaveBeenCalledTimes(2);
  });
});

describe('WatchStopwatch', () => {
  it('keeps laps until it is set back', async () => {
    await render(<Track />);
    await press('Start');
    await pass(62);
    await press('New lap');
    await pass(30.4);
    await press('New lap');
    expect(screen.getByLabelText('Lap 1, 1:02.0')).toBeOnTheScreen();
    expect(screen.getByLabelText('Lap 2, 0:30.4')).toBeOnTheScreen();

    await press('Pause');
    expect(screen.getByText('1:32.4')).toBeOnTheScreen();
    await press('Reset');
    expect(screen.getByText('0:00')).toBeOnTheScreen();
    expect(screen.queryByLabelText('Lap 1, 1:02.0')).toBeNull();
  });
});

describe('WatchTimePicker', () => {
  it('changes one part and leaves the other', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <WatchTimePicker label="Alarm" value="06:45" onChange={onChange} onDone={() => undefined} />,
    );
    const turn = async (name: string, actionName: string): Promise<void> => {
      await fireEvent(screen.getByRole('slider', { name }), 'accessibilityAction', {
        nativeEvent: { actionName },
      });
    };
    await turn('Hours', 'increment');
    expect(onChange).toHaveBeenLastCalledWith('07:45');
    await turn('Minutes', 'decrement');
    expect(onChange).toHaveBeenLastCalledWith('06:44');
  });

  it('follows the wheel, and stays within the day at its ends', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <WatchTimePicker label="Alarm" value="06:45" onChange={onChange} onDone={() => undefined} />,
    );
    const [hours] = screen.container.queryAll(
      ({ props: { snapToInterval } }) => snapToInterval !== undefined,
    );
    if (hours === undefined) throw new Error('There is no wheel.');
    const scrollTo = async (y: number): Promise<void> => {
      await fireEvent.scroll(hours, { nativeEvent: { contentOffset: { y } } });
    };
    await scrollTo(44 * 9 + 10);
    expect(onChange).toHaveBeenLastCalledWith('09:45');
    await scrollTo(-30);
    expect(onChange).toHaveBeenLastCalledWith('00:45');
  });
});

describe('WatchBreathing', () => {
  it('tells when each step begins, and stops after the last breath', async () => {
    const steps: BreathStep[] = [];
    await render(<Calm onStep={(step) => steps.push(step)} />);
    expect(steps).toEqual([]);
    await press('Start');
    for (let second = 0; second < 12; second += 1) await pass(1);
    expect(steps).toEqual(['in', 'out', 'in', 'out']);
    expect(screen.getByText('Finished')).toBeOnTheScreen();
  });
});

describe('WatchWorkout', () => {
  it('hands over the time it has taken when it is paused', async () => {
    const onChange = jest.fn<void, [RunningTime]>();
    await render(
      <WatchWorkout
        title="5.42"
        detail="km, 5:38 each"
        heart={{ rate: 152, zone: 4 }}
        value={{ passed: 60, startedAt: NOON }}
        onChange={onChange}
        onEnd={() => undefined}
      />,
    );
    expect(screen.getByLabelText('152 beats per minute, zone 4 of 5')).toBeOnTheScreen();
    await pass(30);
    expect(screen.getByText('1:30')).toBeOnTheScreen();
    await press('Pause');
    expect(onChange).toHaveBeenCalledWith({ passed: 90 });
  });
});

describe('what is read aloud', () => {
  it('has the time and every fact of a face', async () => {
    await render(
      <WatchFace
        now={NOON}
        rings={[{ text: '6.2k', label: '6,204 steps', share: 0.6 }]}
        line="Physio 14:00"
      />,
    );
    expect(screen.getByLabelText(/^12:00\sPM, 6,204 steps, Physio 14:00$/)).toBeOnTheScreen();
  });

  it.each([
    [0, 'top'],
    [30, 'bottom'],
    [45, 'top'],
  ] as const)(
    'keeps the line of the face clear of the long hand at %i minutes',
    async (minute, edge) => {
      await render(<WatchFace now={NOON + minute * 60_000} line="Physio 14:00" />);
      expect(screen.getByText('Physio 14:00').parent).toHaveStyle({
        [edge]: 1334 / 2 + 750 * 0.22,
      });
    },
  );

  it('has the range of the heart rate, the last one included', async () => {
    await render(<WatchHeartRate rate={52} history={[58, 121, 70]} />);
    expect(screen.getByLabelText('52 beats per minute, 52 to 121')).toBeOnTheScreen();
  });

  it('has the length of each stage of a night', async () => {
    await render(
      <WatchSleep
        from="23:30"
        stages={[
          { stage: 'light', minutes: 50 },
          { stage: 'awake', minutes: 5 },
          { stage: 'light', minutes: 40 },
        ]}
      />,
    );
    expect(screen.getByText('1 h 30 min asleep')).toBeOnTheScreen();
    expect(screen.getByLabelText('Light, 1 h 30 min')).toBeOnTheScreen();
  });
});
