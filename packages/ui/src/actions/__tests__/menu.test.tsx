import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from '../Button';
import { Menu } from '../Menu';
import { SplitButton } from '../SplitButton';

const renderMenu = async (
  onRename: () => void,
  onMove: (folder: string) => void,
): Promise<void> => {
  await render(
    <Menu
      label="Options"
      items={[
        { label: 'Rename', onPress: onRename },
        {
          label: 'Move to',
          items: [
            { label: 'Recipes', onPress: (): void => onMove('Recipes') },
            { label: 'House', disabled: true, onPress: (): void => onMove('House') },
          ],
        },
      ]}
    >
      {(trigger) => <Button {...trigger}>Options</Button>}
    </Menu>,
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Options' }));
};

describe('Menu', () => {
  it('closes and then does what was picked', async () => {
    const onRename = jest.fn<void, []>();
    await renderMenu(onRename, jest.fn<void, [string]>());
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Rename' }));
    expect(onRename).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menuitem')).not.toBeOnTheScreen();
  });

  it('opens a second level and comes back from it', async () => {
    const onMove = jest.fn<void, [string]>();
    await renderMenu(jest.fn<void, []>(), onMove);
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Move to' }));
    expect(screen.queryByRole('menuitem', { name: 'Rename' })).not.toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Move to' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Move to' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Recipes' }));
    expect(onMove).toHaveBeenCalledWith('Recipes');
  });

  it('goes in and out of a second level with the arrows to the side', async () => {
    await renderMenu(jest.fn<void, []>(), jest.fn<void, [string]>());
    const press = async (key: string): Promise<void> => {
      await fireEvent(screen.getByRole('menuitem', { name: 'Move to' }), 'keyDownCapture', {
        nativeEvent: { key },
        preventDefault: jest.fn<void, []>(),
      });
    };

    await press('ArrowRight');
    expect(screen.getByRole('menuitem', { name: 'Recipes' })).toBeOnTheScreen();
    await press('ArrowLeft');
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeOnTheScreen();
  });

  it('stays open on an item that is off', async () => {
    const onMove = jest.fn<void, [string]>();
    await renderMenu(jest.fn<void, []>(), onMove);
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Move to' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'House' }));
    expect(onMove).not.toHaveBeenCalled();
    expect(screen.getByRole('menuitem', { name: 'House' })).toBeOnTheScreen();
  });
});

describe('SplitButton', () => {
  it('keeps the usual way apart from the others', async () => {
    const onPress = jest.fn<void, []>();
    const onLater = jest.fn<void, []>();
    await render(
      <SplitButton
        onPress={onPress}
        optionsLabel="Other ways to send"
        options={[{ label: 'Tomorrow at 08:00', onPress: onLater }]}
      >
        Send now
      </SplitButton>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Other ways to send' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Tomorrow at 08:00' }));
    expect(onLater).toHaveBeenCalledTimes(1);
    expect(onPress).not.toHaveBeenCalled();
  });
});
