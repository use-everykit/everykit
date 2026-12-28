import { fireEvent, render, screen } from '@testing-library/react-native';

import { TextField } from '../TextField';

describe('TextField', () => {
  it('passes on what is typed', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<TextField label="City" value="" onChange={onChange} />);
    await fireEvent.changeText(screen.getByLabelText('City'), 'Porto');
    expect(onChange).toHaveBeenCalledWith('Porto');
  });

  it('shows the error in place of the hint', async () => {
    const field = (
      <TextField label="City" value="" onChange={jest.fn<void, [string]>()} hint="Where you live" />
    );
    await render(field);
    expect(screen.getByText('Where you live')).toBeOnTheScreen();
    await screen.rerender(
      <TextField
        label="City"
        value=""
        onChange={jest.fn<void, [string]>()}
        hint="Where you live"
        error="Type a city"
      />,
    );
    expect(screen.queryByText('Where you live')).toBeNull();
    expect(screen.getByRole('alert')).toHaveTextContent('Type a city');
  });
});
