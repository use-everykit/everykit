import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { AmountPad } from '../AmountPad';
import { ExchangeField } from '../ExchangeField';
import { MoneyField } from '../MoneyField';
import { PinPad } from '../PinPad';
import { UnitField } from '../UnitField';

const press = async (label: string): Promise<void> => {
  await fireEvent.press(screen.getByLabelText(label));
};

describe('AmountPad', () => {
  const Pad: FC<{ readonly currency: string }> = ({ currency }) => {
    const [amount, setAmount] = useState<string>('');
    return (
      <AmountPad
        label="Amount"
        currency={currency}
        value={amount}
        onChange={setAmount}
        presets={[50]}
      />
    );
  };

  it('stops after the decimals of the currency', async () => {
    await render(<Pad currency="EUR" />);
    for (const key of ['0', '1', '2', '.', '7', '5', '9']) await press(key);
    expect(screen.getByText('€12.75')).toBeOnTheScreen();
    await press('Delete the last digit');
    expect(screen.getByText('€12.7')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: '€50' }));
    expect(screen.queryByText('€12.7')).toBeNull();
  });

  it('has a key for thousands when there are no decimals', async () => {
    await render(<Pad currency="JPY" />);
    expect(screen.queryByLabelText('.')).toBeNull();
    await press('4');
    await press('000');
    expect(screen.getByText('¥4,000')).toBeOnTheScreen();
  });
});

describe('PinPad', () => {
  it('reports the last digit and starts over after that', async () => {
    const onChange = jest.fn<void, [string]>();
    const onComplete = jest.fn<void, [string]>();
    const pad = { label: 'Code', onChange, onComplete };
    await render(<PinPad {...pad} value="258" />);
    await press('0');
    expect(onComplete).toHaveBeenCalledWith('2580');
    await screen.rerender(<PinPad {...pad} value="2580" error="Not that one" />);
    expect(screen.getByText('Not that one')).toBeOnTheScreen();
    await press('7');
    expect(onChange).toHaveBeenLastCalledWith('7');
  });
});

describe('MoneyField', () => {
  it('fills in all there is', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <MoneyField label="Amount" currency="EUR" value="" onChange={onChange} max={512.4} />,
    );
    await fireEvent.press(screen.getByText('All'));
    expect(onChange).toHaveBeenCalledWith('512.40');
  });
});

describe('UnitField', () => {
  it('keeps the text of the side that is typed in', async () => {
    const Flour: FC = () => {
      const [cups, setCups] = useState<number | undefined>(2);
      return (
        <UnitField
          units={['Cups', 'Grams']}
          value={cups}
          onChange={setCups}
          convert={(amount) => amount * 125}
          convertBack={(grams) => grams / 125}
        />
      );
    };
    await render(<Flour />);
    expect(screen.getByLabelText('Grams').props['value']).toBe('250');
    await fireEvent.changeText(screen.getByLabelText('Grams'), '100.');
    expect(screen.getByLabelText('Grams').props['value']).toBe('100.');
    expect(screen.getByLabelText('Cups').props['value']).toBe('0.8');
    await fireEvent.changeText(screen.getByLabelText('Cups'), '');
    expect(screen.getByLabelText('Grams').props['value']).toBe('');
  });
});

describe('ExchangeField', () => {
  it('works back from the amount that people get', async () => {
    const onChange = jest.fn<void, [number | undefined]>();
    await render(
      <ExchangeField
        currencies={['EUR', 'JPY']}
        rate={160}
        value={250}
        onChange={onChange}
        onSwap={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByLabelText('You get, JPY').props['value']).toBe('40000');
    await fireEvent.changeText(screen.getByLabelText('You get, JPY'), '8,000');
    expect(onChange).toHaveBeenCalledWith(50);
  });
});
