import { fireEvent, render, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';

import { AddStepper } from '../AddStepper';
import { AskButton } from '../AskButton';
import { Button } from '../Button';
import { FollowButton, type FollowState } from '../FollowButton';
import { Link } from '../Link';
import { Reactions } from '../Reactions';

describe('Button', () => {
  it('takes no presses while busy', async () => {
    const onPress = jest.fn<void, []>();
    await render(
      <Button busy onPress={onPress}>
        Saving
      </Button>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Saving', busy: true }));
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('AskButton', () => {
  it('confirms only on the second press, and goes back to the start', async () => {
    const onConfirm = jest.fn<void, []>();
    await render(
      <AskButton question="Give up Tuesday 10:40?" action="Yes, cancel" onConfirm={onConfirm}>
        Cancel my visit
      </AskButton>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Cancel my visit' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));
    expect(onConfirm).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Cancel my visit' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Yes, cancel' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Cancel my visit' })).toBeOnTheScreen();
  });
});

describe('AddStepper', () => {
  it('adds the first one and stops at the most', async () => {
    const onChange = jest.fn<void, [number]>();
    const { rerender } = await render(
      <AddStepper label="Rye loaf" value={0} max={2} onChange={onChange} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Add Rye loaf' }));
    expect(onChange).toHaveBeenLastCalledWith(1);
    await rerender(<AddStepper label="Rye loaf" value={2} max={2} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Rye loaf: More' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

describe('FollowButton', () => {
  it('asks first when somebody is private', async () => {
    const onChange = jest.fn<void, [FollowState]>();
    const { rerender } = await render(
      <FollowButton name="Nadia" value="none" needsApproval onChange={onChange} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Follow Nadia' }));
    expect(onChange).toHaveBeenLastCalledWith('asked');
    await rerender(<FollowButton name="Nadia" value="asked" needsApproval onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Take back your request to Nadia' }));
    expect(onChange).toHaveBeenLastCalledWith('none');
  });
});

describe('Reactions', () => {
  it('counts yours on top and takes it back on a second press', async () => {
    const onChange = jest.fn<void, ['love' | 'funny' | undefined]>();
    await render(
      <Reactions
        label="Reactions"
        value="funny"
        counts={{ funny: 7 }}
        onChange={onChange}
        options={[
          { value: 'love', label: 'Love it', icon: 'heart' },
          { value: 'funny', label: 'Funny', icon: 'face-happy' },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Funny, 8', checked: true }));
    expect(onChange).toHaveBeenLastCalledWith(undefined);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Love it, 0' }));
    expect(onChange).toHaveBeenLastCalledWith('love');
  });
});

describe('Link', () => {
  it('opens its address unless the app takes over', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue();
    const onPress = jest.fn<void, []>();
    const { rerender } = await render(<Link href="https://kiln.example/rules">house rules</Link>);
    await fireEvent.press(screen.getByRole('link'));
    expect(openURL).toHaveBeenCalledWith('https://kiln.example/rules');
    await rerender(
      <Link href="/rules" onPress={onPress}>
        house rules
      </Link>,
    );
    await fireEvent.press(screen.getByRole('link'), { preventDefault: jest.fn<void, []>() });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(openURL).toHaveBeenCalledTimes(1);
  });
});
