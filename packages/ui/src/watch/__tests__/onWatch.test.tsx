import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { type FC } from 'react';

import { WatchScreen } from '../WatchScreen';
import { WatchText } from '../WatchText';

jest.mock('../isWatch', () => ({ isWatch: true }));

interface PagesProps {
  readonly isSecondOpen: boolean;
}

const Pages: FC<PagesProps> = ({ isSecondOpen }) => (
  <>
    <WatchScreen>
      <WatchText>Shopping</WatchText>
    </WatchScreen>
    {isSecondOpen && (
      <WatchScreen>
        <WatchText>Lemons</WatchText>
      </WatchScreen>
    )}
  </>
);

const crownViews = (): readonly unknown[] =>
  screen.container.queryAll(({ props: { hasTVPreferredFocus } }) => hasTVPreferredFocus === true);

describe('a page on a watch', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('goes back once it is swiped more than half away', async () => {
    const onBack = jest.fn<void, []>();
    await render(
      <WatchScreen onBack={onBack}>
        <WatchText>Lemons</WatchText>
      </WatchScreen>,
    );
    const [pages] = screen.container.queryAll(({ props: { horizontal } }) => horizontal === true);
    if (pages === undefined) throw new Error('There is nothing to swipe.');
    await fireEvent(pages, 'momentumScrollEnd', { nativeEvent: { contentOffset: { x: 740 } } });
    expect(onBack).not.toHaveBeenCalled();
    await fireEvent(pages, 'momentumScrollEnd', { nativeEvent: { contentOffset: { x: 0 } } });
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('gives the crown back to the page below', async () => {
    const { rerender } = await render(<Pages isSecondOpen={false} />);
    const [before] = crownViews();
    await rerender(<Pages isSecondOpen />);
    expect(crownViews()).toHaveLength(2);

    await rerender(<Pages isSecondOpen={false} />);
    await act(() => jest.advanceTimersByTime(1000));
    const [after] = crownViews();
    expect(after).toBeDefined();
    expect(after).not.toBe(before);
  });
});
