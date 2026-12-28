import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { OptionSheet } from '../OptionSheet';

const COUNTRIES = Array.from({ length: 60 }, (_, index) => ({
  value: `c${index}`,
  label: `Country ${index}`,
}));

const renderSheet = async (
  value: string | undefined,
  onChange = jest.fn<void, [string]>(),
): Promise<void> => {
  await render(
    <OptionSheet
      onClose={jest.fn<void, []>()}
      title="Country"
      options={COUNTRIES}
      value={value}
      onChange={onChange}
    />,
  );
};

describe('OptionSheet', () => {
  it('marks the option that is chosen', async () => {
    await renderSheet('c2');
    expect(screen.getByRole('radio', { name: 'Country 2' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Country 3' })).not.toBeChecked();
  });

  it('finds and picks an option far down the list', async () => {
    const onChange = jest.fn<void, [string]>();
    await renderSheet(undefined, onChange);
    await act(async () => fireEvent.changeText(screen.getByLabelText('Search'), '57'));
    await act(async () => fireEvent.press(screen.getByRole('radio', { name: 'Country 57' })));
    expect(onChange).toHaveBeenCalledWith('c57');
  });
});
