import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { BackgroundJob } from '../BackgroundJob';
import { Conflict } from '../Conflict';
import { Outbox } from '../Outbox';
import { RatePrompt } from '../RatePrompt';
import { StorageFull } from '../StorageFull';
import { TryAgainLater } from '../TryAgainLater';
import { TypeToConfirm } from '../TypeToConfirm';
import { UndoHistory } from '../UndoHistory';

describe('TypeToConfirm', () => {
  it('waits for the whole word', async () => {
    const onConfirm = jest.fn<void, []>();
    await render(
      <TypeToConfirm title="Close the shop" word="goodbye" action="Close" onConfirm={onConfirm} />,
    );
    const field = screen.getByLabelText('Type goodbye to go on');
    await fireEvent.changeText(field, 'goodby');
    await fireEvent.press(screen.getByRole('button', { name: 'Close' }));
    expect(onConfirm).not.toHaveBeenCalled();
    await fireEvent.changeText(field, 'Goodbye ');
    await fireEvent.press(screen.getByRole('button', { name: 'Close' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

describe('TryAgainLater', () => {
  beforeEach(() => jest.useFakeTimers({ now: 1_000_000 }));
  afterEach(() => jest.useRealTimers());

  it('counts down and then lets people try', async () => {
    const onRetry = jest.fn<void, []>();
    await render(<TryAgainLater title="Too many codes" until={1_062_000} onRetry={onRetry} />);
    expect(screen.getByLabelText('1 minute and 2 seconds left')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).not.toHaveBeenCalled();

    await act(async () => jest.advanceTimersByTime(3000));
    expect(screen.getByLabelText('0 minutes and 59 seconds left')).toBeOnTheScreen();
    await act(async () => jest.advanceTimersByTime(60_000));
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('RatePrompt', () => {
  it('sends happy people to the store and asks the others why', async () => {
    const onReview = jest.fn<void, []>();
    const onFeedback = jest.fn<void, [number, string]>();
    await render(
      <RatePrompt
        title="Do you like it?"
        onReview={onReview}
        onFeedback={onFeedback}
        onNeverAsk={jest.fn<void, []>()}
      />,
    );
    await fireEvent.press(screen.getByRole('radio', { name: /^2/ }));
    expect(screen.queryByRole('button', { name: 'Write a review' })).toBeNull();
    await fireEvent.changeText(screen.getByLabelText('What gets in your way?'), ' It is slow ');
    await fireEvent.press(screen.getByRole('button', { name: 'Send to the team' }));
    expect(onFeedback).toHaveBeenCalledWith(2, 'It is slow');

    await fireEvent.press(screen.getByRole('radio', { name: /^4/ }));
    await fireEvent.press(screen.getByRole('button', { name: 'Write a review' }));
    expect(onReview).toHaveBeenCalledTimes(1);
  });
});

describe('UndoHistory', () => {
  const steps = [
    { id: 'c', label: 'Moved the sink' },
    { id: 'b', label: 'Added a window' },
    { id: 'a', label: 'Drew the kitchen' },
  ];

  it('goes one step either way, or straight to one', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<UndoHistory steps={steps} current="b" onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
    expect(onChange).toHaveBeenLastCalledWith('a');
    await fireEvent.press(screen.getByRole('button', { name: 'Redo' }));
    expect(onChange).toHaveBeenLastCalledWith('c');
    await fireEvent.press(screen.getByRole('button', { name: 'Moved the sink, Undone' }));
    expect(onChange).toHaveBeenLastCalledWith('c');
  });

  it('stops at both ends', async () => {
    const view = await render(
      <UndoHistory steps={steps} current="a" onChange={jest.fn<void, [string]>()} />,
    );
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
    await view.rerender(
      <UndoHistory steps={steps} current="c" onChange={jest.fn<void, [string]>()} />,
    );
    expect(screen.getByRole('button', { name: 'Redo' })).toBeDisabled();
  });
});

describe('Conflict', () => {
  it('keeps the version that is chosen', async () => {
    const onKeep = jest.fn<void, [string]>();
    await render(
      <Conflict
        mine={{ title: 'Yours', facts: [{ term: 'Open', detail: '6:30' }] }}
        other={{ title: 'Lin', facts: [{ term: 'Open', detail: '7:00' }] }}
        onKeep={onKeep}
      >
        Both of you changed Monday.
      </Conflict>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Keep mine' }));
    expect(onKeep).toHaveBeenLastCalledWith('mine');
    await fireEvent.press(screen.getByRole('radio', { name: 'Lin, Open 7:00' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Keep the other one' }));
    expect(onKeep).toHaveBeenLastCalledWith('other');
  });
});

describe('StorageFull', () => {
  it('adds up what is chosen', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(
      <StorageFull
        title="Full"
        items={[
          { value: 'films', label: 'Films', size: 9 },
          { value: 'maps', label: 'Maps', size: 4 },
        ]}
        used={20}
        free={1}
        format={(size) => `${size} GB`}
        value={['maps']}
        onChange={onChange}
        onFree={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Free up 4 GB' })).toBeEnabled();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Films, 9 GB' }));
    expect(onChange).toHaveBeenCalledWith(['maps', 'films']);
  });
});

describe('BackgroundJob', () => {
  it('does not say it is done before it is', async () => {
    const onPause = jest.fn<void, [boolean]>();
    await render(
      <BackgroundJob
        title="Copying"
        done={999}
        total={1000}
        onPause={onPause}
        onCancel={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByText('99%')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Pause' }));
    expect(onPause).toHaveBeenCalledWith(true);
  });
});

describe('Outbox', () => {
  it('names what each button removes', async () => {
    const onRemove = jest.fn<void, [string]>();
    const view = await render(
      <Outbox
        items={[{ id: 'meter', title: 'Meter reading', icon: 'note' }]}
        onRemove={onRemove}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Remove Meter reading' }));
    expect(onRemove).toHaveBeenCalledWith('meter');
    await view.rerender(<Outbox items={[]} onRemove={onRemove} />);
    expect(screen.getByText('Nothing is waiting')).toBeOnTheScreen();
  });
});
