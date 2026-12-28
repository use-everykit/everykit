import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { type FC, type ReactElement, type ReactNode } from 'react';

import { EverykitProvider } from '../../EverykitProvider';
import { arabicLabels, themes } from '../../theme';
import { WatchButton } from '../WatchButton';
import { WatchChoice } from '../WatchChoice';
import { WatchDialog } from '../WatchDialog';
import { WatchFrame } from '../WatchFrame';
import { WatchMessage } from '../WatchMessage';
import { WatchRow } from '../WatchRow';
import { WatchScreen } from '../WatchScreen';
import { WatchText } from '../WatchText';
import { WatchToggle } from '../WatchToggle';

type Tea = 'mint' | 'sage' | 'black';

const TEAS = [
  { value: 'mint', label: 'Mint' },
  { value: 'sage', label: 'Sage' },
  { value: 'black', label: 'Black' },
] as const;

/** Ten past two in the afternoon, on the clock of the device. */
const AFTERNOON: number = new Date(2027, 2, 9, 14, 10).getTime();

const Framed: FC<{ readonly children: ReactNode }> = ({ children }) => (
  <EverykitProvider scheme="light">
    <WatchFrame>{children}</WatchFrame>
  </EverykitProvider>
);

describe('WatchScreen', () => {
  it('has the dark colors in an app that is light', async () => {
    await render(
      <WatchScreen title="Tea">
        <WatchText>Three minutes</WatchText>
      </WatchScreen>,
      { wrapper: Framed },
    );
    expect(screen.getByText('Three minutes')).toHaveStyle({
      color: themes.aubergine.dark.ink,
    });
  });

  it('writes the time the way the locale does', async () => {
    const page = (
      <WatchScreen showsTime now={AFTERNOON}>
        <WatchText>Tea</WatchText>
      </WatchScreen>
    );
    const { rerender } = await render(<EverykitProvider locale="en-GB">{page}</EverykitProvider>);
    expect(screen.getByText('14:10')).toBeOnTheScreen();

    await rerender(
      <EverykitProvider locale="ar" direction="rtl" numerals="arab" labels={arabicLabels}>
        {page}
      </EverykitProvider>,
    );
    expect(screen.getByText(/٢:١٠/)).toBeOnTheScreen();
  });
});

describe('WatchRow', () => {
  it('reads its parts as one', async () => {
    await render(<WatchRow icon="bus" title="Bus 12" detail="Station Road" value="4 min" />);
    expect(screen.getByLabelText('Bus 12, Station Road, 4 min')).toBeOnTheScreen();
  });

  it('is a checkbox when it can be ticked off', async () => {
    const onPress = jest.fn<void, []>();
    await render(<WatchRow title="Lemons" checked onPress={onPress} />);
    const row = screen.getByRole('checkbox', { name: 'Lemons' });
    expect(row).toBeChecked();
    await fireEvent.press(row);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('takes no presses while it is off', async () => {
    const onPress = jest.fn<void, []>();
    await render(<WatchRow title="Boiler" disabled onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Boiler' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('WatchButton', () => {
  it('takes no presses while it is busy', async () => {
    const onPress = jest.fn<void, []>();
    await render(
      <WatchButton busy onPress={onPress}>
        Opening
      </WatchButton>,
    );
    const button = screen.getByRole('button', { name: 'Opening' });
    expect(button).toBeBusy();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('WatchChoice', () => {
  it('picks one', async () => {
    const onChange = jest.fn<void, [Tea]>();
    await render(<WatchChoice label="Tea" options={TEAS} value="mint" onChange={onChange} />);
    expect(screen.getByRole('radio', { name: 'Mint' })).toBeChecked();
    await fireEvent.press(screen.getByRole('radio', { name: 'Sage' }));
    expect(onChange).toHaveBeenLastCalledWith('sage');
  });

  it('adds and takes away with several', async () => {
    const onChange = jest.fn<void, [readonly Tea[]]>();
    await render(
      <WatchChoice several label="Tea" options={TEAS} value={['mint']} onChange={onChange} />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Black' }));
    expect(onChange).toHaveBeenLastCalledWith(['mint', 'black']);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Mint' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('WatchToggle', () => {
  it('turns over', async () => {
    const onChange = jest.fn<void, [boolean]>();
    await render(<WatchToggle title="Silent" detail="Until 07:00" value onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Silent, Until 07:00' });
    expect(toggle).toBeChecked();
    await fireEvent.press(toggle);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
});

describe('WatchDialog', () => {
  it('has an answer for yes and one for no', async () => {
    const onClose = jest.fn<void, []>();
    const onConfirm = jest.fn<void, []>();
    await render(
      <WatchDialog
        open
        danger
        title="Delete the memo?"
        action="Delete"
        onClose={onClose}
        onConfirm={onConfirm}
      />,
      { wrapper: Framed },
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Delete' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'No' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('WatchMessage', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('goes away by itself when all went well', async () => {
    const onClose = jest.fn<void, []>();
    await render(<WatchMessage open variant="done" title="Paid" onClose={onClose} />, {
      wrapper: Framed,
    });
    expect(onClose).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(3000));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('waits for an answer when something failed', async () => {
    const onClose = jest.fn<void, []>();
    const onRetry = jest.fn<void, []>();
    await render(
      <WatchMessage
        open
        variant="failed"
        title="No ticket yet"
        onClose={onClose}
        onRetry={onRetry}
      />,
      { wrapper: Framed },
    );
    await act(() => jest.advanceTimersByTime(60_000));
    expect(onClose).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('hides the page below, which a remote would still reach', async () => {
    const page = (open: boolean): ReactElement => (
      <>
        <WatchScreen>
          <WatchButton onPress={jest.fn<void, []>()}>Pay</WatchButton>
        </WatchScreen>
        <WatchMessage
          open={open}
          variant="failed"
          title="No ticket"
          onClose={jest.fn<void, []>()}
        />
      </>
    );
    await render(page(true), { wrapper: Framed });
    expect(screen.queryByRole('button', { name: 'Pay' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Close' })).toBeOnTheScreen();

    await screen.rerender(page(false));
    expect(screen.getByRole('button', { name: 'Pay' })).toBeOnTheScreen();
  });
});
