import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type ReactElement, type ReactNode } from 'react';

import { type Option } from '../base';
import { RadioGroup, SeatMap } from '../choices';
import { Chat, type ChatMessage } from '../content';
import { Calendar } from '../dates';
import { AmountPad, Select } from '../fields';

interface HeldProps<Value> {
  readonly start: Value;
  readonly children: (value: Value, onChange: (value: Value) => void) => ReactNode;
}

/** Hands over a new function each time, as an app without the React Compiler does. */
const Held = <Value,>({ start, children }: HeldProps<Value>): ReactElement => {
  'use no memo';
  const [value, setValue] = useState<Value>(start);
  return <>{children(value, (next) => setValue(next))}</>;
};

type Role = 'button' | 'checkbox' | 'radio';

/** Runs `act` and counts the things with a role that were drawn again. */
const redrawn = async (role: Role, act: () => Promise<void>): Promise<number> => {
  const before = screen.getAllByRole(role).map(({ props }) => props);
  await act();
  return screen.getAllByRole(role).filter(({ props }, index) => props !== before[index]).length;
};

const press = async (role: Role, name: string): Promise<void> => {
  await fireEvent.press(screen.getByRole(role, { name }));
};

const TOWNS: readonly Option<string>[] = Array.from({ length: 250 }, (_, index) => ({
  value: String(index),
  label: `Town ${index}`,
}));

const MESSAGES: readonly ChatMessage[] = [
  {
    id: '1',
    author: { id: 'ngozi', name: 'Ngozi' },
    text: 'Did the parcel come?',
    day: '2027-01-09',
    reactions: [{ id: 'like', icon: 'thumb-up', label: 'Likes', count: 1, mine: false }],
  },
];

describe('what a press draws again', () => {
  it('only the old and the new day of a calendar', async () => {
    await render(
      <Held start="2027-01-12">
        {(day, onChange) => <Calendar value={day} onChange={onChange} today="2027-01-09" />}
      </Held>,
    );
    expect(await redrawn('radio', () => press('radio', 'Friday, January 15, 2027'))).toBe(2);
  });

  it('only the old and the new option of a radio group', async () => {
    await render(
      <Held start="3">
        {(town, onChange) => (
          <RadioGroup label="Town" options={TOWNS.slice(0, 20)} value={town} onChange={onChange} />
        )}
      </Held>,
    );
    expect(await redrawn('radio', () => press('radio', 'Town 7'))).toBe(2);
  });

  it('only the pressed seat', async () => {
    await render(
      <Held<readonly string[]> start={[]}>
        {(seats, onChange) => (
          <SeatMap
            label="Seats"
            layout="2+2"
            rows={25}
            taken={['1A']}
            max={2}
            value={seats}
            onChange={onChange}
          />
        )}
      </Held>,
    );
    expect(await redrawn('checkbox', () => press('checkbox', 'Seat 4B'))).toBe(1);
  });

  it('no keys of an amount pad', async () => {
    await render(
      <Held start="24">
        {(amount, onChange) => (
          <AmountPad label="Amount" currency="EUR" value={amount} onChange={onChange} />
        )}
      </Held>,
    );
    expect(await redrawn('button', () => press('button', '7'))).toBe(0);
    expect(screen.getByText('€247')).toBeOnTheScreen();
  });
});

describe('Chat', () => {
  it('leaves the messages alone when the page around it draws again', async () => {
    await render(
      <Held start={0}>
        {(count, onChange) => (
          <>
            <Select label="Town" options={TOWNS} value={String(count)} onChange={() => undefined} />
            <Chat messages={MESSAGES} me="ana" onReact={() => onChange(count + 1)} />
          </>
        )}
      </Held>,
    );
    expect(await redrawn('checkbox', () => press('checkbox', 'Likes, 1'))).toBe(0);
    expect(screen.getByRole('button', { name: 'Town, Town 1' })).toBeOnTheScreen();
  });
});

describe('Select', () => {
  it('draws only the first of many options until someone scrolls or searches', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<Select label="Town" options={TOWNS} value={undefined} onChange={onChange} />);
    await press('button', 'Town');
    expect(screen.getAllByRole('radio').length).toBeLessThan(40);

    await fireEvent.changeText(screen.getByLabelText('Search'), 'town 249');
    await press('radio', 'Town 249');
    expect(onChange).toHaveBeenCalledWith('249');
    expect(screen.queryByRole('radio')).not.toBeOnTheScreen();
  });
});
