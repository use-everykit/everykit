import { useMemo, type FC, type ReactNode } from 'react';

import { localizeTexts, ModalOutlet, ModalProvider, PageDirection, PointerStyles } from './base';
import { ActionSheetProvider, ConfirmProvider, ToastProvider } from './overlays';
import {
  englishLabels,
  LabelsContext,
  LocaleContext,
  localeWith,
  ThemeProvider,
  type Direction,
  type Labels,
  type MonthNames,
  type Numerals,
  type Scheme,
  type Theme,
} from './theme';

interface EverykitProviderProps {
  readonly theme?: Theme;
  /** Follows the device unless set. */
  readonly scheme?: Scheme | 'system';
  /** A language tag such as `en-GB` or `ar`, for dates, numbers and money. */
  readonly locale?: string;
  /** 123 or ١٢٣ in everything that components write. The locale decides unless set. */
  readonly numerals?: Numerals;
  /** Arabic names of the months: كانون الثاني, يناير or جانفي. The locale decides unless set. */
  readonly monthNames?: MonthNames;
  /** For an app that changes its language without starting again. Follows the page or the phone unless set. */
  readonly direction?: Direction;
  /** Translations of the words that components say on their own. English where left out. */
  readonly labels?: Partial<Labels>;
  readonly children: ReactNode;
}

const EverykitProvider: FC<EverykitProviderProps> = ({
  theme,
  scheme,
  locale = 'en',
  numerals,
  monthNames,
  direction,
  labels,
  children,
}) => {
  const localeTag = localeWith(locale, { numerals, monthNames });
  const allLabels = useMemo<Labels>(
    () => localizeTexts({ ...englishLabels, ...labels }, localeTag),
    [labels, localeTag],
  );

  return (
    <ThemeProvider {...(theme && { theme })} {...(scheme && { scheme })}>
      <PointerStyles />
      <LocaleContext value={localeTag}>
        <LabelsContext value={allLabels}>
          <PageDirection direction={direction}>
            <ModalProvider>
              <ToastProvider>
                <ConfirmProvider>
                  <ActionSheetProvider>
                    {children}
                    <ModalOutlet />
                  </ActionSheetProvider>
                </ConfirmProvider>
              </ToastProvider>
            </ModalProvider>
          </PageDirection>
        </LabelsContext>
      </LocaleContext>
    </ThemeProvider>
  );
};

export { EverykitProvider, type EverykitProviderProps };
