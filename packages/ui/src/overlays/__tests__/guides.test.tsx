import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useRef, useState, type FC } from 'react';
import { BackHandler, Platform, View, type HostInstance } from 'react-native';

import { Button } from '../../actions';
import { ConfirmProvider } from '../confirm';
import { Tour } from '../Tour';
import { useUnsavedChanges } from '../useUnsavedChanges';

const pressButton = async (name: string): Promise<void> => {
  await fireEvent.press(screen.getByRole('button', { name }));
};

describe('Tour', () => {
  const ScanTour: FC = () => {
    const camera = useRef<HostInstance>(null);
    const [step, setStep] = useState<number | undefined>(0);
    return (
      <>
        <View ref={camera} />
        <Tour
          steps={[
            { target: camera, title: 'Scan the paper', text: 'Hold it flat.' },
            { target: camera, title: 'Check the words', text: 'Tap any word we misread.' },
          ]}
          step={step}
          onStepChange={setStep}
        />
      </>
    );
  };

  it('goes through the steps and closes at the end', async () => {
    await render(<ScanTour />);
    await pressButton('Next, 2 of 2');
    expect(screen.getByText('Check the words')).toBeOnTheScreen();
    expect(screen.queryByText('Skip tour')).toBeNull();
    await pressButton('Done');
    expect(screen.queryByText('Check the words')).toBeNull();
  });

  it('can be skipped', async () => {
    await render(<ScanTour />);
    await pressButton('Skip tour');
    expect(screen.queryByText('Scan the paper')).toBeNull();
  });
});

interface BookingProps {
  readonly isDirty: boolean;
  readonly onAnswer: (canLeave: boolean) => void;
  readonly onBack?: () => void;
}

const Booking: FC<BookingProps> = ({ isDirty, onAnswer, onBack }) => {
  const canLeave = useUnsavedChanges(isDirty, {
    message: 'You took two guests off the list.',
    ...(onBack !== undefined && { onBack }),
  });
  return <Button onPress={() => void canLeave().then(onAnswer)}>Close</Button>;
};

describe('useUnsavedChanges', () => {
  it('asks only when there is something to lose', async () => {
    const onAnswer = jest.fn<void, [boolean]>();
    const { rerender } = await render(<Booking isDirty={false} onAnswer={onAnswer} />, {
      wrapper: ConfirmProvider,
    });
    await pressButton('Close');
    expect(onAnswer).toHaveBeenLastCalledWith(true);

    await rerender(<Booking isDirty onAnswer={onAnswer} />);
    await pressButton('Close');
    expect(screen.getByText('You took two guests off the list.')).toBeOnTheScreen();
    await pressButton('Cancel');
    expect(onAnswer).toHaveBeenLastCalledWith(false);
  });

  it('holds up the back button of Android', async () => {
    const restore = jest.replaceProperty(Platform, 'OS', 'android');
    const remove = jest.fn<void, []>();
    type Listener = Parameters<typeof BackHandler.addEventListener>[1];
    const pressBack: { current: Listener } = { current: () => false };
    const listen = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_, listener) => {
      pressBack.current = listener;
      return { remove };
    });
    const onBack = jest.fn<void, []>();
    const booking = { onAnswer: jest.fn<void, [boolean]>(), onBack };
    const { rerender } = await render(<Booking isDirty {...booking} />, {
      wrapper: ConfirmProvider,
    });

    await act(async () => {
      expect(pressBack.current({ type: 'hardwareBackPress', timeStamp: 0 })).toBe(true);
      await Promise.resolve();
    });
    expect(onBack).not.toHaveBeenCalled();
    await pressButton('Leave');
    expect(onBack).toHaveBeenCalledTimes(1);

    await rerender(<Booking isDirty={false} {...booking} />);
    expect(remove).toHaveBeenCalled();
    restore.restore();
    listen.mockRestore();
  });
});
