type UnitSystem = 'metric' | 'imperial';

/** Always kept in metric units, so that switching to pounds and back changes nothing. */
interface BodySize {
  readonly kg: number | undefined;
  readonly cm: number | undefined;
}

interface FeetAndInches {
  readonly feet: number | undefined;
  readonly inches: number | undefined;
}

const KG_PER_POUND: number = 0.45359237;
const CM_PER_INCH: number = 2.54;
const INCHES_PER_FOOT: number = 12;

const toHundredths = (value: number): number => Number(value.toFixed(2));

const toPounds = (kg: number | undefined): number | undefined =>
  kg === undefined ? undefined : Math.round(kg / KG_PER_POUND);

const fromPounds = (pounds: number | undefined): number | undefined =>
  pounds === undefined ? undefined : toHundredths(pounds * KG_PER_POUND);

const toFeet = (cm: number | undefined): FeetAndInches => {
  if (cm === undefined) return { feet: undefined, inches: undefined };
  const inches = Math.round(cm / CM_PER_INCH);
  return { feet: Math.floor(inches / INCHES_PER_FOOT), inches: inches % INCHES_PER_FOOT };
};

/** Nobody is zero feet tall, so that means the boxes were emptied one after the other. */
const fromFeet = ({ feet = 0, inches = 0 }: FeetAndInches): number | undefined => {
  const total = feet * INCHES_PER_FOOT + inches;
  return total === 0 ? undefined : toHundredths(total * CM_PER_INCH);
};

export {
  fromFeet,
  fromPounds,
  toFeet,
  toPounds,
  type BodySize,
  type FeetAndInches,
  type UnitSystem,
};
