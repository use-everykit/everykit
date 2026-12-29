import { type CurrentTheme } from '../theme';

/**
 * Tells the browser whether the page is light or dark, for what it draws itself, such as the scroll
 * bars on Windows and Linux. `:where` lets any rule of the app win.
 */
const pageCss = ({ scheme, colors }: Pick<CurrentTheme, 'scheme' | 'colors'>): string =>
  `:where(html) { color-scheme: ${scheme}; scrollbar-color: ${colors.line} transparent; }`;

export { pageCss };
