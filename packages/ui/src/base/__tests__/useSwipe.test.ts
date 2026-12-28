import { renderHook } from '@testing-library/react-native';
import { I18nManager } from 'react-native';

import { dragArea } from '../dragArea';
import { swipeDirection, useSwipe } from '../useSwipe';

const FROM = { x: 200, y: 100 };

describe('swipeDirection', () => {
  it('follows the reading direction', () => {
    expect(swipeDirection(FROM, { x: 150, y: 104 }, false)).toBe('start');
    expect(swipeDirection(FROM, { x: 150, y: 104 }, true)).toBe('end');
    expect(swipeDirection(FROM, { x: 250, y: 104 }, false)).toBe('end');
  });

  it('leaves taps and scrolling alone', () => {
    expect(swipeDirection(FROM, { x: 190, y: 100 }, false)).toBeUndefined();
    expect(swipeDirection(FROM, { x: 160, y: 160 }, false)).toBeUndefined();
  });
});

describe('useSwipe on iOS', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('stops the swipe back only while a swipe that way does something', async () => {
    const onSwipe = jest.fn<void, ['start' | 'end']>();
    const open = await renderHook(() => useSwipe(onSwipe, { start: false, end: true }));
    expect(open.result.current).toMatchObject(dragArea);
    const closed = await renderHook(() => useSwipe(onSwipe, { start: true, end: false }));
    expect(closed.result.current.nativeID).toBeUndefined();
  });

  it('knows that iOS can read the other way than the app', async () => {
    jest.replaceProperty(I18nManager, 'isRTL', true);
    const { result } = await renderHook(() =>
      useSwipe(jest.fn<void, ['start' | 'end']>(), { start: true, end: false }),
    );
    expect(result.current).toMatchObject(dragArea);
  });
});
