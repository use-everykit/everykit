import { numberFormatter } from '../base';
import { type Labels } from '../theme';

const UNITS = ['B', 'kB', 'MB', 'GB'] as const;
const THOUSAND: number = 1000;

const formatFileSize = (bytes: number, locale: string, names: Labels['fileSizes']): string => {
  let size = bytes;
  let unit = 0;
  while (size >= THOUSAND && unit < UNITS.length - 1) {
    size /= THOUSAND;
    unit += 1;
  }
  const digits = unit > 1 && size < 100 ? 1 : 0;
  const number = numberFormatter(locale, { maximumFractionDigits: digits }).format(size);
  return `${number} ${names[UNITS[unit] ?? 'GB']}`;
};

export { formatFileSize };
