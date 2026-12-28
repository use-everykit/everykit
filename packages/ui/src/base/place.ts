import { createContext, useContext } from 'react';
import { type ViewStyle } from 'react-native';

import { useTheme } from '../theme';
import { gapForRing } from './focusRing';

type Direction = 'row' | 'column';

/** Between the parts of a group. */
const PART_GAP: number = gapForRing(2);

/** Which corners of a component lie on the outside of its group. */
interface Place {
  readonly topStart: boolean;
  readonly topEnd: boolean;
  readonly bottomStart: boolean;
  readonly bottomEnd: boolean;
  /** Whether it takes an equal share of a row. */
  readonly equal: boolean;
}

const places = new Map<string, Place>();

/** Hands out the same object for the same place, so that no part renders again for nothing. */
const samePlace = (place: Place): Place => {
  const key = Object.values(place).join();
  const known = places.get(key);
  if (known !== undefined) return known;
  places.set(key, place);
  return place;
};

const ALONE: Place = samePlace({
  topStart: true,
  topEnd: true,
  bottomStart: true,
  bottomEnd: true,
  equal: false,
});

const PlaceContext = createContext<Place>(ALONE);

const placeInGroup = (
  group: Place,
  direction: Direction,
  index: number,
  count: number,
  equal: boolean,
): Place => {
  const isFirst = index === 0;
  const isLast = index === count - 1;
  const isRow = direction === 'row';
  return samePlace({
    topStart: group.topStart && isFirst,
    topEnd: group.topEnd && (isRow ? isLast : isFirst),
    bottomStart: group.bottomStart && (isRow ? isFirst : isLast),
    bottomEnd: group.bottomEnd && isLast,
    equal: isRow && equal,
  });
};

/** The corners of a component, rounded by `radius` where it does not join another one. */
const usePlaceStyle = (radius?: number): ViewStyle => {
  const { corners } = useTheme();
  const place = useContext(PlaceContext);
  const corner = (isOuter: boolean): number =>
    isOuter ? (radius ?? corners.outer) : corners.joined;
  return {
    borderTopStartRadius: corner(place.topStart),
    borderTopEndRadius: corner(place.topEnd),
    borderBottomStartRadius: corner(place.bottomStart),
    borderBottomEndRadius: corner(place.bottomEnd),
    ...(place.equal && { flex: 1 }),
  };
};

export {
  ALONE,
  PART_GAP,
  PlaceContext,
  placeInGroup,
  samePlace,
  usePlaceStyle,
  type Direction,
  type Place,
};
