import { type FC } from 'react';

import { UseBorrowedFocusExample } from './UseBorrowedFocusExample';
import { UseFirstFocusExample } from './UseFirstFocusExample';
import { UseInputRingExample } from './UseInputRingExample';
import { UseLabelsExample } from './UseLabelsExample';
import { UseLocaleExample } from './UseLocaleExample';
import { UseNumberExample } from './UseNumberExample';
import { UsePlaceStyleExample } from './UsePlaceStyleExample';
import { UseScrollDirectionExample } from './UseScrollDirectionExample';
import { UseThemeExample } from './UseThemeExample';
import { UseWindowSizeExample } from './UseWindowSizeExample';

const examples: Readonly<Record<string, FC>> = {
  useTheme: UseThemeExample,
  useLocale: UseLocaleExample,
  useLabels: UseLabelsExample,
  useNumber: UseNumberExample,
  useWindowSize: UseWindowSizeExample,
  usePlaceStyle: UsePlaceStyleExample,
  useInputRing: UseInputRingExample,
  useFirstFocus: UseFirstFocusExample,
  useBorrowedFocus: UseBorrowedFocusExample,
  useScrollDirection: UseScrollDirectionExample,
};

export { examples };
