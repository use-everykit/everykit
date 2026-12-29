import { type Colors } from './colors';
import { type Corners } from './createTheme';

/** Without strict settings, TypeScript lets apps pass `undefined` for what they do not want to set. */
const defined = <Values extends Partial<Colors> | Partial<Corners>>(
  values: Values,
): Partial<Values> => {
  const set: Partial<Values> = { ...values };
  for (const name in set) {
    if (set[name] === undefined) delete set[name];
  }
  return set;
};

export { defined };
