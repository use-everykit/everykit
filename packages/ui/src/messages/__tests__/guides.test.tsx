import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { DataChoices } from '../DataChoices';
import { PlacePrompt } from '../PlacePrompt';

type Purpose = 'bookings' | 'crashes' | 'pages';

describe('DataChoices', () => {
  it('leaves the required part out of the value', async () => {
    const onChange = jest.fn<void, [readonly Purpose[]]>();
    await render(
      <DataChoices<Purpose>
        title="What may we keep?"
        text="The app works the same."
        parts={[
          { value: 'bookings', label: 'Your bookings', required: true },
          { value: 'crashes', label: 'Crash reports' },
          { value: 'pages', label: 'Pages you open' },
        ]}
        value={['crashes']}
        onChange={onChange}
        onSave={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByRole('switch', { name: 'Your bookings' })).toBeChecked();
    expect(screen.getByRole('switch', { name: 'Your bookings' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: 'All of it' }));
    expect(onChange).toHaveBeenLastCalledWith(['crashes', 'pages']);
    await fireEvent.press(screen.getByRole('switch', { name: 'Crash reports' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('PlacePrompt', () => {
  it('takes a town only when there is one', async () => {
    const onSubmit = jest.fn<void, []>();
    const Pharmacy: FC = () => {
      const [town, setTown] = useState<string>('');
      return (
        <PlacePrompt
          title="Where are you?"
          text="A town is enough."
          value={town}
          onChange={setTown}
          onSubmit={onSubmit}
          onTurnOn={jest.fn<void, []>()}
        />
      );
    };
    await render(<Pharmacy />);
    const field = screen.getByLabelText('City or postal code');
    await fireEvent.changeText(field, '  ');
    await fireEvent(field, 'submitEditing');
    expect(onSubmit).not.toHaveBeenCalled();
    await fireEvent.changeText(field, 'Leith');
    await fireEvent.press(screen.getByRole('button', { name: 'Use this' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
