import { fireEvent, render, screen } from '@testing-library/react-native';

import { CrownDial } from '../CrownDial';

jest.mock('../isWatch', () => ({ isWatch: true }));

/** What one notch of the crown scrolls. */
const NOTCH: number = 64;

describe('CrownDial', () => {
  it('tells each step once and stays on the scale', async () => {
    const onTurn = jest.fn<void, [number]>();
    await render(<CrownDial position={4} last={10} onTurn={onTurn} />);
    const [dial] = screen.container.queryAll(
      ({ props: { overScrollMode } }) => overScrollMode === 'always',
    );
    if (dial === undefined) throw new Error('There is nothing to turn.');
    const scrollTo = async (y: number): Promise<void> => {
      await fireEvent.scroll(dial, { nativeEvent: { contentOffset: { x: 0, y } } });
    };

    await scrollTo(4 * NOTCH);
    expect(onTurn).not.toHaveBeenCalled();
    await scrollTo(5 * NOTCH);
    await scrollTo(5 * NOTCH + 3);
    expect(onTurn.mock.calls).toEqual([[5]]);
    await scrollTo(40 * NOTCH);
    expect(onTurn).toHaveBeenLastCalledWith(10);
  });
});
