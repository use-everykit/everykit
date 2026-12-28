import { numberFormatter, withSign } from '../base';
import { isolate } from '../theme';

/** Without the unit, and with the minus where the language has it. */
const formatDegrees = (degrees: number, locale: string, decimals: number = 0): string => {
  const scale = 10 ** decimals;
  // -0.4 rounds to a minus zero, which would keep its sign.
  const rounded = Math.round(degrees * scale) / scale || 0;
  return isolate(`${withSign(numberFormatter(locale).format(rounded), '−')}°`);
};

export { formatDegrees };
