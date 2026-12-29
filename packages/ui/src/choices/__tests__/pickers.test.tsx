import { fireEvent, render, screen } from '@testing-library/react-native';
import { type ReactElement } from 'react';

import { type Option } from '../../base';
import { extendTheme, ThemeProvider, themes } from '../../theme';
import { Consent } from '../Consent';
import { GuestPicker } from '../GuestPicker';
import { PermissionGrid } from '../PermissionGrid';
import { RangeSlider, type NumberRange } from '../RangeSlider';
import { Ranking } from '../Ranking';
import { SizePicker } from '../SizePicker';
import { Slider } from '../Slider';
import { Swatches } from '../Swatches';
import { VariantGrid } from '../VariantGrid';

const act = async (label: string, actionName: string): Promise<void> => {
  await fireEvent(screen.getByLabelText(label), 'accessibilityAction', {
    nativeEvent: { actionName },
  });
};

describe('Slider', () => {
  it('moves by a step for a screen reader and stops at the end', async () => {
    const onChange = jest.fn<void, [number]>();
    await render(<Slider label="Distance" value={45} max={50} step={5} onChange={onChange} />);
    await act('Distance', 'increment');
    expect(onChange).toHaveBeenLastCalledWith(50);
    await screen.rerender(
      <Slider label="Distance" value={50} max={50} step={5} onChange={onChange} />,
    );
    await act('Distance', 'increment');
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

describe('RangeSlider', () => {
  it('keeps the two ends apart', async () => {
    const onChange = jest.fn<void, [NumberRange]>();
    await render(<RangeSlider label="Price" value={[20, 30]} step={10} onChange={onChange} />);
    await act('Price, lowest', 'increment');
    expect(onChange).not.toHaveBeenCalled();
    await act('Price, highest', 'increment');
    expect(onChange).toHaveBeenCalledWith([20, 40]);
  });
});

describe('GuestPicker', () => {
  it('counts only the guests who share the places', async () => {
    const onChange = jest.fn<void, [Readonly<Record<'adults' | 'children' | 'pets', number>>]>();
    await render(
      <GuestPicker
        label="Guests"
        max={3}
        value={{ adults: 2, children: 1, pets: 1 }}
        onChange={onChange}
        options={[
          { value: 'adults', label: 'Adults' },
          { value: 'children', label: 'Children' },
          { value: 'pets', label: 'Pets', max: 2 },
        ]}
      />,
    );
    expect(screen.getByRole('button', { name: 'Children: More' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: 'Pets: More' }));
    expect(onChange).toHaveBeenCalledWith({ adults: 2, children: 1, pets: 2 });
  });
});

describe('Ranking', () => {
  it('swaps neighbors and says so', async () => {
    const onChange = jest.fn<void, [readonly Option<string>[]]>();
    const [bled, bari, home] = ['Bled', 'Bari', 'Home'].map((label) => ({ value: label, label }));
    if (bled === undefined || bari === undefined || home === undefined) throw new Error('No items');
    await render(<Ranking label="Holidays" items={[bled, bari, home]} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Move Home up' }));
    expect(onChange).toHaveBeenCalledWith([bled, home, bari]);
    expect(screen.getByText('Home is now number 2.')).toBeOnTheScreen();
  });
});

describe('Consent', () => {
  it('names the button after what is allowed and never drops the required part', async () => {
    const onChange = jest.fn<void, [readonly ('app' | 'mail' | 'run')[]]>();
    const consent = (value: readonly ('app' | 'mail' | 'run')[]): ReactElement => (
      <Consent
        label="Uses"
        value={value}
        onChange={onChange}
        onSubmit={jest.fn<void, []>()}
        parts={[
          { value: 'run', label: 'Run the clinic', required: true },
          { value: 'app', label: 'Improve the app' },
          { value: 'mail', label: 'News by email' },
        ]}
      />
    );
    await render(consent([]));
    expect(screen.getByRole('button', { name: 'Allow only what is needed' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'All' }));
    expect(onChange).toHaveBeenLastCalledWith(['app', 'mail']);
    await screen.rerender(consent(['mail']));
    expect(screen.getByRole('button', { name: 'Allow these 2' })).toBeOnTheScreen();
    expect(screen.getByRole('checkbox', { name: 'All', checked: 'mixed' })).toBeOnTheScreen();
  });
});

describe('SizePicker', () => {
  it('offers a message for a size that is sold out', async () => {
    const onNotify = jest.fn<void, [string]>();
    await render(
      <SizePicker
        label="Size"
        value="43"
        onChange={jest.fn<void, [string]>()}
        onNotify={onNotify}
        options={[
          { value: '42', label: '42' },
          { value: '43', label: '43', soldOut: true },
        ]}
      />,
    );
    expect(screen.getByText('No 43 left')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Tell me' }));
    expect(onNotify).toHaveBeenCalledWith('43');
  });
});

describe('VariantGrid', () => {
  it('does not let people choose what is gone', async () => {
    const onChange = jest.fn<void, [{ row: string; column: string }]>();
    await render(
      <VariantGrid
        label="Shirt"
        rows={[{ value: 'home', label: 'Home' }]}
        columns={[
          { value: 's', label: 'S' },
          { value: 'm', label: 'M' },
        ]}
        stock={(_, column) => (column === 's' ? 0 : 4)}
        value={undefined}
        onChange={onChange}
      />,
    );
    await fireEvent.press(screen.getByRole('radio', { name: 'Home, S, 0 left' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('radio', { name: 'Home, M, 4 left' }));
    expect(onChange).toHaveBeenCalledWith({ row: 'home', column: 'm' });
  });
});

describe('PermissionGrid', () => {
  it('changes one right and leaves the locked role alone', async () => {
    const onChange = jest.fn<void, [Readonly<Record<string, readonly string[]>>]>();
    await render(
      <PermissionGrid
        label="Rights"
        roles={[
          { value: 'owner', label: 'Owner', locked: true },
          { value: 'baker', label: 'Baker' },
        ]}
        actions={[{ value: 'prices', label: 'Change prices' }]}
        value={{ prices: ['owner'] }}
        onChange={onChange}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Owner, Change prices' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Baker, Change prices' }));
    expect(onChange).toHaveBeenCalledWith({ prices: ['owner', 'baker'] });
  });
});

describe('Swatches', () => {
  it('works in a theme with colors that are not hex', async () => {
    const theme = extendTheme(themes.moss, { light: { canvas: 'var(--canvas)', ink: 'black' } });
    await render(
      <ThemeProvider theme={theme} scheme="light">
        <Swatches
          label="Color"
          options={[
            { value: 'red', label: 'Red', color: '#b3261e' },
            { value: 'chalk', label: 'Chalk', color: '#f6f3ec' },
          ]}
          value="red"
          onChange={jest.fn<void, [string]>()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByRole('radio', { name: 'Red' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Red' })).not.toHaveStyle({ borderWidth: 1.5 });
    expect(screen.getByRole('radio', { name: 'Chalk' })).toHaveStyle({ borderWidth: 1.5 });
  });
});
