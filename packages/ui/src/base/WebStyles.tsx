import { useContext, type FC } from 'react';
import { Platform } from 'react-native';

import { DirectionContext, useTheme } from '../theme';
import { pageCss } from './pageCss';
import { pointerCss } from './pointerCss';

/** What a browser needs beside the components. A phone does without. */
const WebStyles: FC = () => {
  const theme = useTheme();
  // A provider inside another one is a part of the page and must not change the rest of it.
  const isWholePage = useContext(DirectionContext) === undefined;

  if (Platform.OS !== 'web') return null;
  return (
    <>
      {isWholePage && <style>{pageCss(theme)}</style>}
      <style>{pointerCss(theme.colors)}</style>
    </>
  );
};

export { WebStyles };
