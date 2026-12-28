import { clampCrop, cropArea, WHOLE_PHOTO } from '../crop';

const PHOTO = { width: 3600, height: 2400 };

describe('cropArea', () => {
  it('takes the largest square from the middle', () => {
    expect(cropArea(WHOLE_PHOTO, PHOTO, 1)).toEqual({
      left: 600,
      top: 0,
      width: 2400,
      height: 2400,
    });
  });

  it('stays inside the photo in a corner', () => {
    const area = cropArea({ x: 1, y: 1, zoom: 2 }, PHOTO, 16 / 9);
    expect(area).toMatchObject({ width: 1800, height: 1012 });
    expect(area.left + area.width).toBeLessThanOrEqual(3600);
    expect(area.top + area.height).toBeLessThanOrEqual(2400);
  });
});

describe('clampCrop', () => {
  it('moves a part back that would leave the photo after zooming out', () => {
    const corner = clampCrop({ x: 0, y: 0, zoom: 4 }, PHOTO, 1);
    expect(clampCrop({ ...corner, zoom: 0.5 }, PHOTO, 1)).toEqual({ x: 1 / 3, y: 0.5, zoom: 1 });
  });
});
