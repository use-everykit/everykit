/** Which part of a photo stays. The numbers do not depend on how large it is shown. */
interface Crop {
  /** The middle of the part, from 0 at the left of the photo to 1 at the right. */
  readonly x: number;
  /** From 0 at the top to 1 at the bottom. */
  readonly y: number;
  /** At 1 the part is as large as the photo allows. */
  readonly zoom: number;
}

interface Size {
  readonly width: number;
  readonly height: number;
}

interface PixelArea extends Size {
  readonly left: number;
  readonly top: number;
}

const WHOLE_PHOTO: Crop = { x: 0.5, y: 0.5, zoom: 1 };
const MAX_ZOOM: number = 4;

/** The largest size with this shape, which is its width divided by its height. */
const fitShape = (room: Size, shape: number): Size => {
  const width = Math.min(room.width, room.height * shape);
  return { width, height: width / shape };
};

const clamp = (value: number, least: number, most: number): number =>
  Math.min(most, Math.max(least, value));

/** Keeps the whole part inside the photo. */
const clampCrop = (crop: Crop, photo: Size, shape: number): Crop => {
  const zoom = clamp(crop.zoom, 1, MAX_ZOOM);
  const part = fitShape(photo, shape);
  const halfWidth = part.width / zoom / photo.width / 2;
  const halfHeight = part.height / zoom / photo.height / 2;
  return {
    x: clamp(crop.x, halfWidth, 1 - halfWidth),
    y: clamp(crop.y, halfHeight, 1 - halfHeight),
    zoom,
  };
};

/** The part in pixels of the photo, for the code that cuts it out. */
const cropArea = (crop: Crop, photo: Size, shape: number): PixelArea => {
  const { x, y, zoom } = clampCrop(crop, photo, shape);
  const part = fitShape(photo, shape);
  const width = Math.floor(part.width / zoom);
  const height = Math.floor(part.height / zoom);
  return {
    left: clamp(Math.round(x * photo.width - width / 2), 0, photo.width - width),
    top: clamp(Math.round(y * photo.height - height / 2), 0, photo.height - height),
    width,
    height,
  };
};

export {
  clampCrop,
  cropArea,
  fitShape,
  MAX_ZOOM,
  WHOLE_PHOTO,
  type Crop,
  type PixelArea,
  type Size,
};
