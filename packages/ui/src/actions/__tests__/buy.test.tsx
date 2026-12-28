import { fireEvent, render, screen } from '@testing-library/react-native';

import { BuyButton } from '../BuyButton';
import { SignIn } from '../SignIn';

describe('BuyButton', () => {
  it('says the price of all of them', async () => {
    const onQuantityChange = jest.fn<void, [number]>();
    const onPress = jest.fn<void, []>();
    await render(
      <BuyButton
        price={4.8}
        currency="EUR"
        quantity={3}
        max={3}
        onQuantityChange={onQuantityChange}
        onPress={onPress}
      >
        Add rye loaf
      </BuyButton>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Add rye loaf, €14.40' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'How many: More' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: 'How many: Less' }));
    expect(onQuantityChange).toHaveBeenCalledWith(2);
  });
});

describe('SignIn', () => {
  it('waits for the way that was picked', async () => {
    const onPick = jest.fn<void, ['email' | 'passkey']>();
    await render(
      <SignIn
        label="Ways to sign in"
        methods={[
          { value: 'email', label: 'Continue with email', icon: 'mail' },
          { value: 'passkey', label: 'Use a passkey', icon: 'key' },
        ]}
        busy="passkey"
        onPick={onPick}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Continue with email' }));
    expect(onPick).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Use a passkey' })).toBeBusy();
  });
});
