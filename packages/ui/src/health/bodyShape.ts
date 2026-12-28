import { PART_GAP } from '../base';
import { type Labels } from '../theme';

type BodyView = 'front' | 'back';
type BodyPlace = Parameters<Labels['bodyPart']>[0];
type LimbPlace = Exclude<BodyPlace, 'head' | 'chest' | 'belly' | 'hips'>;
type BodyPart = Exclude<BodyPlace, LimbPlace> | `${'left' | 'right'}-${LimbPlace}`;
/** Such as `front-left-knee` or `back-head`. */
type BodySpot = `${BodyView}-${BodyPart}`;
type Pain = 'mild' | 'strong';
type Pains = Readonly<Partial<Record<BodySpot, Pain>>>;

interface PlacedPart {
  readonly place: BodyPlace;
  /** The side of the body itself, so the left arm is on the right when it faces you. */
  readonly side: 'left' | 'right' | undefined;
  readonly spot: BodySpot;
  readonly frame: Frame;
}

interface Frame {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

const ARM_WIDTH: number = 40;
const TRUNK_WIDTH: number = 104;
const TRUNK_LEFT: number = ARM_WIDTH + PART_GAP;
const LEG_WIDTH: number = (TRUNK_WIDTH - PART_GAP) / 2;
const HEAD_SIDE: number = 62;
const SHOULDERS: number = HEAD_SIDE + PART_GAP;
const BODY_WIDTH: number = TRUNK_WIDTH + 2 * TRUNK_LEFT;

const HEAD: Frame = {
  left: (BODY_WIDTH - HEAD_SIDE) / 2,
  top: 0,
  width: HEAD_SIDE,
  height: HEAD_SIDE,
};

/** One below the other, with the same gap as between the parts of a group. */
const stacked = <Name extends BodyPlace>(
  { left, top, width }: Omit<Frame, 'height'>,
  parts: readonly (readonly [Name, number])[],
): readonly (readonly [Name, Frame])[] =>
  parts.map(([place, height], index) => {
    const above = parts.slice(0, index).reduce((sum, [, other]) => sum + other + PART_GAP, 0);
    return [place, { left, top: top + above, width, height }];
  });

const bottomOf = (parts: readonly (readonly [BodyPlace, Frame])[]): number =>
  Math.max(...parts.map(([, { top, height }]) => top + height));

const TRUNK = stacked({ left: TRUNK_LEFT, top: SHOULDERS, width: TRUNK_WIDTH }, [
  ['chest', 84],
  ['belly', 62],
  ['hips', 46],
]);

const MIDDLE: readonly (readonly [Exclude<BodyPlace, LimbPlace>, Frame])[] = [
  ['head', HEAD],
  ...TRUNK,
];

/** Those on the left of the drawing. The others mirror them. */
const LIMBS: readonly (readonly [LimbPlace, Frame])[] = [
  ...stacked({ left: 0, top: SHOULDERS, width: ARM_WIDTH }, [
    ['upper-arm', 88],
    ['forearm', 84],
    ['hand', 44],
  ]),
  ...stacked({ left: TRUNK_LEFT, top: bottomOf(TRUNK) + PART_GAP, width: LEG_WIDTH }, [
    ['thigh', 84],
    ['knee', 44],
    ['shin', 58],
    ['foot', 34],
  ]),
];

const BODY_HEIGHT: number = bottomOf(LIMBS);

const partsSeenFrom = (view: BodyView): readonly PlacedPart[] => {
  const [near, far] =
    view === 'front' ? (['right', 'left'] as const) : (['left', 'right'] as const);
  return [
    ...MIDDLE.map(([place, frame]) => ({
      place,
      side: undefined,
      spot: `${view}-${place}` as const,
      frame,
    })),
    ...LIMBS.flatMap(([place, frame]) => [
      { place, side: near, spot: `${view}-${near}-${place}` as const, frame },
      {
        place,
        side: far,
        spot: `${view}-${far}-${place}` as const,
        frame: { ...frame, left: BODY_WIDTH - frame.left - frame.width },
      },
    ]),
  ];
};

const BODY: Readonly<Record<BodyView, readonly PlacedPart[]>> = {
  front: partsSeenFrom('front'),
  back: partsSeenFrom('back'),
};

/** From nothing to a bit, to a lot, and back to nothing. */
const pressSpot = (pains: Pains, spot: BodySpot): Pains => {
  const { [spot]: pain, ...others } = pains;
  if (pain === 'strong') return others;
  return { ...others, [spot]: pain === undefined ? 'mild' : 'strong' };
};

export {
  BODY,
  BODY_HEIGHT,
  BODY_WIDTH,
  pressSpot,
  type BodySpot,
  type BodyView,
  type Pain,
  type Pains,
  type PlacedPart,
};
