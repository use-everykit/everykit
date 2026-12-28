import { shownInToolbar } from '../toolbarRoom';

const widthFor = (buttons: number): number => buttons * 52 + (buttons - 1) * 2;

describe('shownInToolbar', () => {
  it('shows everything that fits exactly', () => {
    expect(shownInToolbar(4, widthFor(4), false)).toBe(4);
  });

  it('gives up one more place for the button that holds the rest', () => {
    expect(shownInToolbar(5, widthFor(4), false)).toBe(3);
    expect(shownInToolbar(4, widthFor(4), true)).toBe(3);
    expect(shownInToolbar(3, widthFor(4), true)).toBe(3);
  });

  it('never goes below zero', () => {
    expect(shownInToolbar(3, 0, false)).toBe(0);
  });
});
