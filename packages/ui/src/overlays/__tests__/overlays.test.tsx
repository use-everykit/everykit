import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { type FC } from 'react';

import { Button } from '../../actions';
import { ActionSheetProvider, useActionSheet } from '../actionSheet';
import { CommandSearch } from '../CommandSearch';
import { ContextMenu } from '../ContextMenu';
import { Dialog } from '../Dialog';
import { SelectionToolbar } from '../SelectionToolbar';
import { ToastProvider, useToast } from '../toast';

type PhotoSource = 'camera' | 'library';

interface AskerProps {
  readonly onAnswer: (source: PhotoSource | undefined) => void;
}

const Asker: FC<AskerProps> = ({ onAnswer }) => {
  const pickAction = useActionSheet();
  const ask = async (): Promise<void> => {
    onAnswer(
      await pickAction({
        title: 'Change photo',
        options: [
          { value: 'camera', label: 'Take a photo' },
          { value: 'library', label: 'Choose from library' },
        ],
      }),
    );
  };

  return <Button onPress={() => void ask()}>Change photo</Button>;
};

describe('useActionSheet', () => {
  it('answers with what was picked, or with nothing', async () => {
    const onAnswer = jest.fn<void, [PhotoSource | undefined]>();
    await render(
      <ActionSheetProvider>
        <Asker onAnswer={onAnswer} />
      </ActionSheetProvider>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Change photo' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Choose from library' }));
    expect(onAnswer).toHaveBeenLastCalledWith('library');
    expect(screen.queryByRole('button', { name: 'Take a photo' })).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Change photo' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));
    expect(onAnswer).toHaveBeenLastCalledWith(undefined);
  });
});

describe('ContextMenu', () => {
  it('opens on a long press and leaves the short one alone', async () => {
    const onPress = jest.fn<void, []>();
    await render(
      <ContextMenu
        label="Photo of the harbour"
        onPress={onPress}
        items={[{ label: 'Save to phone', onPress: jest.fn<void, []>() }]}
      >
        {null}
      </ContextMenu>,
    );
    const photo = screen.getByRole('button', { name: 'Photo of the harbour' });
    await fireEvent.press(photo);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menuitem')).not.toBeOnTheScreen();
    await fireEvent(photo, 'longPress');
    expect(screen.getByRole('menuitem', { name: 'Save to phone' })).toBeOnTheScreen();
  });
});

describe('CommandSearch', () => {
  it('runs the row that the arrow keys chose', async () => {
    const onFind = jest.fn<void, []>();
    const onPrint = jest.fn<void, []>();
    const onClose = jest.fn<void, []>();
    await render(
      <CommandSearch
        open
        onClose={onClose}
        placeholder="Type a task"
        commands={[
          { label: 'Find a patient', onPress: onFind },
          { label: 'Print today', onPress: onPrint },
        ]}
      />,
    );
    const input = screen.getByRole('combobox', { name: 'Type a task' });
    const preventDefault = jest.fn<void, []>();
    await fireEvent(input, 'keyPress', { nativeEvent: { key: 'ArrowDown' }, preventDefault });
    await fireEvent(input, 'submitEditing');
    expect(onPrint).toHaveBeenCalledTimes(1);
    expect(onFind).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);

    await fireEvent.changeText(input, 'zebra');
    await fireEvent(input, 'submitEditing');
    expect(screen.getByText('Nothing found')).toBeOnTheScreen();
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('SelectionToolbar', () => {
  it('turns one style on and off without touching the others', async () => {
    const onChange = jest.fn<void, [readonly ('bold' | 'italic')[]]>();
    await render(
      <SelectionToolbar
        label="Style the selected words"
        value={['bold']}
        onChange={onChange}
        tools={[
          { value: 'bold', label: 'Bold', icon: 'bold' },
          { value: 'italic', label: 'Italic', icon: 'italic' },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Italic' }));
    expect(onChange).toHaveBeenLastCalledWith(['bold', 'italic']);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Bold', checked: true }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

const Deleter: FC<{ readonly onUndo: () => void }> = ({ onUndo }) => {
  const showToast = useToast();
  return (
    <>
      <Button onPress={() => showToast('Pot deleted', { action: 'Undo', onAction: onUndo })}>
        Delete
      </Button>
      <Button onPress={() => showToast('Link copied')}>Copy</Button>
    </>
  );
};

describe('useToast', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const pass = async (milliseconds: number): Promise<void> => {
    await act(async () => {
      await jest.advanceTimersByTimeAsync(milliseconds);
    });
  };

  it('stays longer when there is something to press', async () => {
    const onUndo = jest.fn<void, []>();
    await render(
      <ToastProvider>
        <Deleter onUndo={onUndo} />
      </ToastProvider>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Copy' }));
    await pass(5000);
    expect(screen.queryByText('Link copied')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Delete' }));
    await pass(5000);
    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Pot deleted')).not.toBeOnTheScreen();
  });

  it('shows in the dialog that is open, and below it once that is closed', async () => {
    const Page: FC<{ readonly open: boolean }> = ({ open }) => (
      <ToastProvider>
        <Dialog open={open} onClose={jest.fn<void, []>()} title="Celadon jug">
          <Deleter onUndo={jest.fn<void, []>()} />
        </Dialog>
      </ToastProvider>
    );
    await render(<Page open />);
    await fireEvent.press(screen.getByRole('button', { name: 'Copy' }));
    expect(screen.getAllByLabelText('Celadon jug')[0]).toHaveTextContent(/Link copied/);
    await screen.rerender(<Page open={false} />);
    expect(screen.getByText('Link copied')).toBeOnTheScreen();
  });

  it('keeps the toast that an action shows', async () => {
    const Offer: FC = () => {
      const showToast = useToast();
      return (
        <Button
          onPress={() =>
            showToast('Pot deleted', { action: 'Undo', onAction: () => showToast('Back again') })
          }
        >
          Delete
        </Button>
      );
    };
    await render(
      <ToastProvider>
        <Offer />
      </ToastProvider>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Delete' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Back again')).toBeOnTheScreen();
  });
});
