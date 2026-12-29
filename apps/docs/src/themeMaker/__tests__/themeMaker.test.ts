import { themes } from '@everykit/ui';

import { COLOR_ROLES } from '../colorRoles';
import { writeTheme } from '../writeTheme';

describe('COLOR_ROLES', () => {
  it('has every color that is not see-through', () => {
    const { scrim: _scrim, hover: _hover, ...solid } = themes.aubergine.light;
    expect(COLOR_ROLES.map(({ value }) => value).sort()).toEqual(Object.keys(solid).sort());
  });
});

describe('writeTheme', () => {
  it('needs no extendTheme without changes', () => {
    const code = writeTheme('moss', { light: {}, dark: {} });
    expect(code).toContain('const theme = themes.moss;');
    expect(code).not.toContain('extendTheme');
  });

  it('writes only the mode that has changes', () => {
    const code = writeTheme('moss', { light: {}, dark: { primary: '#ff00aa' } });
    expect(code).toContain(
      "extendTheme(themes.moss, {\n  dark: {\n    primary: '#ff00aa',\n  },\n});",
    );
    expect(code).not.toContain('light');
  });

  it('writes both modes', () => {
    const code = writeTheme('mono', { light: { ink: '#111111' }, dark: { ink: '#eeeeee' } });
    expect(code).toContain("light: {\n    ink: '#111111',");
    expect(code).toContain("dark: {\n    ink: '#eeeeee',");
  });
});
