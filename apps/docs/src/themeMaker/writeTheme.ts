import { type Colors, type Scheme, type ThemeName } from '@everykit/ui';

type ColorChanges = Readonly<Record<Scheme, Partial<Colors>>>;

const SCHEMES: readonly Scheme[] = ['light', 'dark'];

const writeColors = (scheme: Scheme, colors: Partial<Colors>): string => {
  const lines = Object.entries(colors).map(([name, color]) => `    ${name}: '${color}',\n`);
  return lines.length === 0 ? '' : `  ${scheme}: {\n${lines.join('')}  },\n`;
};

/** The code for a theme that starts from a finished one. */
const writeTheme = (name: ThemeName, changes: ColorChanges): string => {
  const colors = SCHEMES.map((scheme) => writeColors(scheme, changes[scheme])).join('');
  return colors === ''
    ? `import { themes } from '@everykit/ui';\n\nconst theme = themes.${name};`
    : `import { extendTheme, themes } from '@everykit/ui';\n\nconst theme = extendTheme(themes.${name}, {\n${colors}});`;
};

export { writeTheme, type ColorChanges };
