import { placePopup, type Anchor, type PopupSpace } from '../popupPlacement';

const phone: PopupSpace = {
  width: 390,
  height: 800,
  insets: { top: 50, right: 0, bottom: 30, left: 0 },
};
const button = (start: number, top: number): Anchor => ({ start, top, width: 50, height: 50 });

describe('placePopup', () => {
  it('hangs below, lined up with the side that leaves the most room', () => {
    expect(placePopup(button(20, 100), phone, 200)).toMatchObject({
      side: 'below',
      align: 'start',
      offset: 152,
      inset: 20,
    });
    expect(placePopup(button(320, 100), phone, 200)).toMatchObject({ align: 'end', inset: 20 });
  });

  it('goes above when only that side has the room', () => {
    expect(placePopup(button(20, 650), phone, 200)).toMatchObject({ side: 'above', offset: 152 });
  });

  it('covers the button when a low window has room on neither side', () => {
    const lying = { ...phone, width: 850, height: 390 };

    expect(placePopup(button(20, 180), lying, 400)).toMatchObject({ maxHeight: 260, offset: 88 });
    expect(placePopup(button(20, 120), { ...lying, height: 300 }, 400)).toMatchObject({
      maxHeight: 196,
      offset: 62,
    });
  });

  it('takes the middle of a narrow window when neither edge leaves room for a menu', () => {
    expect(placePopup(button(170, 700), phone, 200)).toMatchObject({
      align: 'center',
      maxWidth: 366,
    });
    expect(placePopup(button(475, 700), { ...phone, width: 1000 }, 200).align).toBe('start');
  });

  it('takes the larger side when it fits on neither, and stops at the safe area', () => {
    expect(placePopup(button(20, 300), phone, 2000)).toMatchObject({
      side: 'below',
      maxHeight: 800 - 350 - 30 - 12 - 2,
    });
    expect(placePopup(button(20, 500), phone, 2000)).toMatchObject({
      side: 'above',
      maxHeight: 500 - 50 - 12 - 2,
    });
  });
});
