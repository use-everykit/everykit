import { type CurrentTheme } from '../theme';
import { pointerColors } from './pointerCss';

/**
 * Tells the browser whether the page is light or dark, for what it draws itself, such as the scroll
 * bars on Windows and Linux. `:where` lets any rule of the app win.
 */
const pageCss = ({ scheme, colors }: Pick<CurrentTheme, 'scheme' | 'colors'>): string => {
  const variables = Object.entries(pointerColors(colors)).map(
    ([name, color]) => `${name}: ${color};`,
  );
  return `:where(html) { color-scheme: ${scheme}; scrollbar-color: ${colors.line} transparent; ${variables.join(' ')} }`;
};

export { pageCss };
