import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { LocaleContext } from '../../theme';
import { BirthDateField } from '../BirthDateField';
import { Calendar } from '../Calendar';
import { DateField } from '../DateField';
import { DateRangeField } from '../DateRangeField';
import { type DateRange } from '../day';
import { TimeField } from '../TimeField';
import { TimeGrid } from '../TimeGrid';

describe('Calendar', () => {
  it('picks a day and skips the ones that are out of reach', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <Calendar
        value={undefined}
        onChange={onChange}
        min="2027-01-09"
        max="2027-02-10"
        isDisabled={(day) => day === '2027-01-20'}
        today="2027-01-09"
      />,
    );
    await fireEvent.press(screen.getByRole('radio', { name: 'Friday, January 8, 2027' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Wednesday, January 20, 2027' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();

    await fireEvent.press(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('radio', { name: 'Wednesday, February 10, 2027' }));
    expect(onChange).toHaveBeenCalledWith('2027-02-10');
  });

  it('picks a range in two presses', async () => {
    const Stay: FC = () => {
      const [stay, setStay] = useState<DateRange | undefined>(undefined);
      return <Calendar mode="range" value={stay} onChange={setStay} today="2027-01-09" />;
    };
    await render(<Stay />);
    const day = (name: string): ReturnType<typeof screen.getByRole> =>
      screen.getByRole('checkbox', { name });
    await fireEvent.press(day('Thursday, January 14, 2027'));
    expect(day('Friday, January 15, 2027')).not.toBeChecked();
    await fireEvent.press(day('Monday, January 18, 2027'));
    expect(day('Friday, January 15, 2027')).toBeChecked();
    expect(day('Tuesday, January 19, 2027')).not.toBeChecked();
  });
});

describe('DateField', () => {
  it('closes once a day is picked', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <DateField label="Return" value={undefined} onChange={onChange} today="2027-01-09" />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Return, Choose a day' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Tuesday, January 12, 2027' }));
    expect(onChange).toHaveBeenCalledWith('2027-01-12');
    expect(screen.queryByRole('radio')).toBeNull();
  });
});

describe('DateRangeField', () => {
  it('moves the first day, then the last one', async () => {
    const onChange = jest.fn<void, [DateRange]>();
    await render(
      <DateRangeField
        names={['Arrive', 'Leave']}
        value={{ from: '2027-01-14', until: '2027-01-18' }}
        onChange={onChange}
        min="2027-01-14"
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Wednesday, January 13' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Friday, January 15' }));
    expect(onChange).toHaveBeenLastCalledWith({ from: '2027-01-15', until: '2027-01-18' });
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Tuesday, January 19' }));
    expect(onChange).toHaveBeenLastCalledWith({ from: '2027-01-14', until: '2027-01-19' });
  });
});

interface BornProps {
  readonly onChange: (day: string | undefined) => void;
}

const Born: FC<BornProps> = ({ onChange }) => {
  const [born, setBorn] = useState<string | undefined>(undefined);
  return (
    <LocaleContext value="en-GB">
      <BirthDateField
        label="Date of birth"
        value={born}
        minAge={18}
        today="2027-01-09"
        onChange={(day) => {
          setBorn(day);
          onChange(day);
        }}
      />
    </LocaleContext>
  );
};

describe('BirthDateField', () => {
  const type = async (day: string, month: string, year: string): Promise<void> => {
    await fireEvent.changeText(screen.getByLabelText('Day'), day);
    await fireEvent.changeText(screen.getByLabelText('Month'), month);
    await fireEvent.changeText(screen.getByLabelText('Year'), year);
  };

  it('reports a day once it is complete, and nothing while it changes', async () => {
    const onChange = jest.fn<void, [string | undefined]>();
    await render(<Born onChange={onChange} />);
    await type('9', '1', '2009');
    expect(onChange).toHaveBeenLastCalledWith('2009-01-09');
    expect(screen.getByText(/18 years old/)).toBeOnTheScreen();
    await fireEvent.changeText(screen.getByLabelText('Year'), '200');
    expect(onChange).toHaveBeenLastCalledWith(undefined);
    expect(screen.getByLabelText('Day')).toHaveProp('value', '9');
  });

  it('says what is wrong', async () => {
    await render(<Born onChange={jest.fn<void, [string | undefined]>()} />);
    await type('10', '01', '2009');
    expect(screen.getByText('You have to be 18 or older')).toBeOnTheScreen();
    await type('31', '02', '1990');
    expect(screen.getByText('There is no such day')).toBeOnTheScreen();
    await type('01', '02', '2027');
    expect(screen.getByText('That day has not come yet')).toBeOnTheScreen();
  });
});

describe('TimeGrid', () => {
  it('keeps the minutes when the hour changes, and wraps at midnight', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<TimeGrid value="23:59" onChange={onChange} />);
    await fireEvent.press(screen.getByText('7'));
    expect(onChange).toHaveBeenLastCalledWith('07:59');
    await fireEvent.press(screen.getByRole('radio', { name: /^11:05/ }));
    expect(onChange).toHaveBeenLastCalledWith('23:05');
    await fireEvent.press(screen.getByRole('button', { name: 'One minute later' }));
    expect(onChange).toHaveBeenLastCalledWith('00:00');
  });
});

describe('TimeField', () => {
  it('takes noon when that is what shows on Done', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<TimeField label="Alarm" value={undefined} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Alarm, Choose a time' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));
    expect(onChange).toHaveBeenCalledWith('12:00');
  });
});
