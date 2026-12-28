import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { KeyboardBar } from '../KeyboardBar';
import { LetterStrip } from '../LetterStrip';
import { PageDots } from '../PageDots';
import { Pager } from '../Pager';
import { SearchHeader } from '../SearchHeader';
import { SelectionHeader } from '../SelectionHeader';
import { SideMenu } from '../SideMenu';
import { TabBar } from '../TabBar';
import { WelcomeSlides } from '../WelcomeSlides';

type Tab = 'week' | 'club';

describe('TabBar', () => {
  it('reads the count with the tab and opens choices without leaving it', async () => {
    const onChange = jest.fn<void, [Tab]>();
    const onRun = jest.fn<void, []>();
    await render(
      <TabBar
        label="Pages"
        value="week"
        onChange={onChange}
        options={[
          { value: 'week', label: 'Week', icon: 'calendar' },
          { value: 'club', label: 'Club', icon: 'users', badge: 3 },
        ]}
        action={{
          icon: 'plus',
          label: 'Record something',
          items: [{ label: 'Start a run', onPress: onRun }],
        }}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Record something' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Start a run' }));
    expect(onRun).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('tab', { name: 'Club, 3' }));
    expect(onChange).toHaveBeenCalledWith('club');
  });
});

describe('Pager', () => {
  it('stops at both ends and jumps to any page', async () => {
    const onChange = jest.fn<void, [number]>();
    const { rerender } = await render(<Pager page={1} count={12} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Previous page' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Page 1 of 12' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: '9' }));
    expect(onChange).toHaveBeenLastCalledWith(9);
    await rerender(<Pager page={12} count={12} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

describe('SelectionHeader', () => {
  it('offers its actions only while something is selected', async () => {
    const actions = [{ icon: 'trash', label: 'Delete', onPress: jest.fn<void, []>() }] as const;
    const handlers = { onClear: jest.fn<void, []>(), onSelectAll: jest.fn<void, []>() };
    const { rerender } = await render(
      <SelectionHeader title="Recordings" count={0} actions={actions} {...handlers} />,
    );
    expect(screen.getByText('Recordings')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
    await rerender(
      <SelectionHeader title="Recordings" count={2} actions={actions} {...handlers} />,
    );
    expect(screen.getByText('2 selected')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Stop selecting' }));
    expect(handlers.onClear).toHaveBeenCalledTimes(1);
  });
});

describe('SearchHeader', () => {
  it('clears the text, and shows the button for it only when there is some', async () => {
    const onChange = jest.fn<void, [string]>();
    const props = {
      label: 'Find a stop',
      onChange,
      onBack: jest.fn<void, []>(),
      scopes: [{ value: 'all', label: 'All' }],
      scope: 'all',
      onScopeChange: jest.fn<void, [string]>(),
    } as const;
    const { rerender } = await render(<SearchHeader {...props} value="" />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeOnTheScreen();
    await rerender(<SearchHeader {...props} value="spl" />);
    await fireEvent.press(screen.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

describe('SideMenu', () => {
  it('closes when a page is picked', async () => {
    const onClose = jest.fn<void, []>();
    const onChange = jest.fn<void, ['shop' | 'orders']>();
    await render(
      <SideMenu
        label="Pages"
        open
        onClose={onClose}
        value="shop"
        onChange={onChange}
        options={[
          { value: 'shop', label: 'Shop', icon: 'home' },
          { value: 'orders', label: 'Orders', icon: 'bag' },
        ]}
      />,
    );
    await fireEvent.press(screen.getByText('Orders'));
    expect(onChange).toHaveBeenCalledWith('orders');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('WelcomeSlides', () => {
  it('skips only from the first slide and finishes only from the last', async () => {
    const onDone = jest.fn<void, []>();
    const onSkip = jest.fn<void, []>();
    await render(
      <WelcomeSlides
        doneLabel="Start walking"
        onDone={onDone}
        onSkip={onSkip}
        slides={[
          { title: 'Pick a path', text: 'Near you.', picture: <Text>Path</Text> },
          { title: 'No signal', text: 'Still works.', picture: <Text>Hills</Text> },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('No signal')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(onSkip).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Skip' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole('button', { name: 'Next' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Start walking' }));
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});

describe('LetterStrip', () => {
  it('moves by one letter for a screen reader and stays within the letters', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<LetterStrip letters={['A', 'D', 'K']} value="K" onChange={onChange} />);
    const strip = screen.getByRole('slider', { name: 'Jump to a letter' });
    await fireEvent(strip, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent(strip, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
    expect(onChange).toHaveBeenCalledWith('D');
  });
});

describe('KeyboardBar', () => {
  it('walks through the fields', async () => {
    const onChange = jest.fn<void, [number]>();
    await render(
      <KeyboardBar
        fields={['Street', 'Postal code', 'City']}
        index={2}
        onChange={onChange}
        onDone={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByText('City, 3 of 3')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Next field' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Previous field' }));
    expect(onChange).toHaveBeenCalledWith(1);
  });
});

describe('PageDots', () => {
  it('says which page it is', async () => {
    await render(<PageDots count={5} page={2} />);
    expect(screen.getByRole('img', { name: 'Page 2 of 5' })).toBeOnTheScreen();
  });
});
