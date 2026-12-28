import { sheetPlacement } from '../sheetPlacement';

describe('sheetPlacement', () => {
  it('keeps a sheet at the bottom of a phone, also in landscape', () => {
    expect(sheetPlacement(393, 852)).toEqual({ placement: 'bottom', gap: 40 });
    expect(sheetPlacement(852, 393)).toEqual({ placement: 'bottom', gap: 12 });
  });

  it('puts it in the middle of a tablet and a desktop window', () => {
    expect(sheetPlacement(768, 1024).placement).toBe('center');
    expect(sheetPlacement(1440, 900).placement).toBe('center');
  });
});
