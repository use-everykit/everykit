import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { LocaleContext } from '../../theme';
import { Clocks } from '../Clocks';
import { HabitWeek } from '../HabitWeek';
import { type WeekHours } from '../hours';
import { OpeningHoursField } from '../OpeningHoursField';
import { type Repeat } from '../repeat';
import { RepeatRule } from '../RepeatRule';

describe('RepeatRule', () => {
  it('keeps at least one weekday', async () => {
    const onChange = jest.fn<void, [Repeat]>();
    const Rule: FC = () => {
      const [rule, setRule] = useState<Repeat>({ every: 1, unit: 'week', on: ['tue'] });
      return (
        <RepeatRule
          value={rule}
          today="2027-01-04"
          onChange={(next) => {
            setRule(next);
            onChange(next);
          }}
        />
      );
    };
    await render(<Rule />);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Tuesday' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Monday' }));
    expect(
      screen.getByText('Every week on Monday and Tuesday. Next: Jan 5, Jan 11 and Jan 12.'),
    ).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: 'Months' }));
    expect(screen.getByText('Every month. Next: Feb 4, Mar 4 and Apr 4.')).toBeOnTheScreen();
  });
});

describe('OpeningHoursField', () => {
  const hours: WeekHours = {
    mon: [{ from: '07:00', until: '15:00' }],
    tue: [{ from: '08:00', until: '18:00' }],
    wed: [],
    thu: [],
    fri: [],
    sat: [],
    sun: [],
  };

  it('copies the first day to the open days only', async () => {
    const onChange = jest.fn<void, [WeekHours]>();
    await render(<OpeningHoursField value={hours} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Copy Monday to every open day' }));
    expect(onChange).toHaveBeenCalledWith({ ...hours, tue: hours.mon });
  });

  it('opens a closed day', async () => {
    const onChange = jest.fn<void, [WeekHours]>();
    await render(<OpeningHoursField value={hours} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('switch', { name: 'Wed' }));
    expect(onChange).toHaveBeenCalledWith({ ...hours, wed: [{ from: '09:00', until: '17:00' }] });
  });
});

describe('HabitWeek', () => {
  it('reports the habit and the day', async () => {
    const onToggle = jest.fn<void, [string, string]>();
    await render(
      <HabitWeek
        start="2027-01-11"
        habits={[{ id: 'read', name: 'Read', icon: 'book' }]}
        done={{ read: ['2027-01-11'] }}
        onToggle={onToggle}
      />,
    );
    expect(screen.getByRole('checkbox', { name: 'Read, Monday' })).toBeChecked();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Read, Sunday' }));
    expect(onToggle).toHaveBeenCalledWith('read', '2027-01-17');
  });
});

describe('Clocks', () => {
  it('says how far away each place is, also across the date line', async () => {
    await render(
      <LocaleContext value="en-GB">
        <Clocks
          home="Europe/Lisbon"
          now={Date.UTC(2027, 6, 1, 20, 30)}
          places={[
            { id: 'lisbon', name: 'Porto', timeZone: 'Europe/Lisbon' },
            { id: 'recife', name: 'Recife', timeZone: 'America/Recife' },
            { id: 'kathmandu', name: 'Kathmandu', timeZone: 'Asia/Kathmandu' },
          ]}
        />
      </LocaleContext>,
    );
    expect(screen.getByText('21:30')).toBeOnTheScreen();
    expect(screen.getByText('Same as here')).toBeOnTheScreen();
    expect(screen.getByText('4 h behind')).toBeOnTheScreen();
    expect(screen.getByText('02:15')).toBeOnTheScreen();
    expect(screen.getByText('4 h 45 min ahead, Friday')).toBeOnTheScreen();
  });
});
