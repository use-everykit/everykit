import { themes, type Colors, type Theme } from '@everykit/ui';

/**
 * The pages are written before anyone opens them, so they cannot know who prefers dark. With
 * variables the browser picks the colors before it draws anything.
 */
const variables: Colors = {
  canvas: 'var(--canvas)',
  surface: 'var(--surface)',
  ink: 'var(--ink)',
  muted: 'var(--muted)',
  line: 'var(--line)',
  primary: 'var(--primary)',
  onPrimary: 'var(--onPrimary)',
  tint: 'var(--tint)',
  onTint: 'var(--onTint)',
  accent: 'var(--accent)',
  onAccent: 'var(--onAccent)',
  good: 'var(--good)',
  goodTint: 'var(--goodTint)',
  warn: 'var(--warn)',
  warnTint: 'var(--warnTint)',
  bad: 'var(--bad)',
  onBad: 'var(--onBad)',
  badTint: 'var(--badTint)',
  note: 'var(--note)',
  noteTint: 'var(--noteTint)',
  scrim: 'var(--scrim)',
  hover: 'var(--hover)',
};

const BASE: Theme = themes.aubergine;

/** Watches are always dark, so the dark colors stay as they are. */
const siteTheme: Theme = {
  ...BASE,
  light: variables,
  fonts: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
};

const declare = (colors: Colors): string =>
  Object.entries(colors)
    .map(([name, color]) => `--${name}:${color}`)
    .join(';');

const COLOR_CSS: string = [
  `:root{color-scheme:light;${declare(BASE.light)}}`,
  `:root[data-scheme=dark]{color-scheme:dark;${declare(BASE.dark)}}`,
].join('');

/** Runs before the page is drawn. */
const SCHEME_SCRIPT = `(() => {
  const saved = localStorage.getItem('scheme');
  const isDark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.scheme = isDark ? 'dark' : 'light';
})();`;

export { COLOR_CSS, SCHEME_SCRIPT, siteTheme };
