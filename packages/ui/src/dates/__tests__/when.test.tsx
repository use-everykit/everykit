import { fireEvent, render, screen } from '@testing-library/react-native';

import { AgeCheck } from '../AgeCheck';
import { WhenField } from '../WhenField';

describe('WhenField', () => {
  it('keeps the time when another day is picked', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <WhenField label="Haircut" value="2027-01-08T09:30" onChange={onChange} today="2027-01-04" />,
    );
    await fireEvent.press(screen.getByText('Friday, January 8, 2027'));
    await fireEvent.press(screen.getByRole('radio', { name: /January 12/ }));
    expect(onChange).toHaveBeenLastCalledWith('2027-01-12T09:30');
  });

  it('asks for the day first', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <WhenField
        label="Haircut"
        value={undefined}
        onChange={onChange}
        today="2027-01-04"
        picks={[{ value: '2027-01-05T12:00', label: 'Tomorrow at noon' }]}
      />,
    );
    expect(screen.queryByText('12:00 PM')).toBeNull();
    await fireEvent.press(screen.getByRole('radio', { name: 'Tomorrow at noon' }));
    expect(onChange).toHaveBeenLastCalledWith('2027-01-05T12:00');
  });
});

describe('AgeCheck', () => {
  const answer = async (year: string): Promise<jest.Mock<void, [boolean]>> => {
    const onResult = jest.fn<void, [boolean]>();
    await render(
      <AgeCheck
        label="When were you born?"
        minAge={16}
        youngText="A parent joins with you."
        youngAction="Ask a parent"
        onResult={onResult}
        today="2027-03-10"
      />,
    );
    await fireEvent.changeText(screen.getByLabelText('Day'), '11');
    await fireEvent.changeText(screen.getByLabelText('Month'), '3');
    await fireEvent.changeText(screen.getByLabelText('Year'), year);
    return onResult;
  };

  it('counts a birthday that is tomorrow as not old enough', async () => {
    const onResult = await answer('2011');
    expect(screen.getByText('A parent joins with you.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Ask a parent' }));
    expect(onResult).toHaveBeenCalledWith(false);
  });

  it('lets older people go on', async () => {
    const onResult = await answer('2010');
    await fireEvent.press(screen.getByRole('button', { name: 'Next' }));
    expect(onResult).toHaveBeenCalledWith(true);
  });

  it('takes no day that is still to come', async () => {
    await answer('2028');
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});
