import { fireEvent, render, screen } from '@testing-library/react-native';

import { contrast, extendTheme, ThemeProvider, themes } from '../../theme';
import { CodePanel } from '../CodePanel';

describe('CodePanel', () => {
  it('can be scanned in a dark theme with a deep main color', async () => {
    const theme = extendTheme(themes.cobalt, { dark: { primary: '#1751d5' } });
    const { ink, canvas } = theme.dark;
    await render(
      <ThemeProvider theme={theme} scheme="dark">
        <CodePanel code={{ bars: [2, 1, 1, 2, 1, 4] }} caption="Seat 11" />
      </ThemeProvider>,
    );
    await fireEvent(screen.getByRole('img'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 58 } },
    });

    expect(screen.getByText('Seat 11', { includeHiddenElements: true })).toHaveStyle({
      color: canvas,
    });
    expect(contrast(canvas, ink)).toBeGreaterThanOrEqual(7);
  });
});
