import { render, screen } from '@testing-library/react-native';
import { type FC } from 'react';

import { formatDay, formatMoney, Text, useNumber } from '../base';
import { EverykitProvider, type EverykitProviderProps } from '../EverykitProvider';
import { arabicLabels, useLabels, useLocale } from '../theme';

const Sample: FC = () => {
  const locale = useLocale();
  const labels = useLabels();
  const number = useNumber();

  return (
    <>
      <Text testID="day">{formatDay('2027-01-14', locale)}</Text>
      <Text testID="count">{number(1250)}</Text>
      <Text testID="money">{formatMoney(9.5, 'EUR', locale).replace(/\u200f/g, '')}</Text>
      <Text testID="label">{labels.page(3, 12)}</Text>
    </>
  );
};

const App: FC<Omit<EverykitProviderProps, 'children'>> = (props) => (
  <EverykitProvider {...props}>
    <Sample />
  </EverykitProvider>
);

const textOf = (id: string): unknown => screen.getByTestId(id).props['children'];

const shown = (): readonly unknown[] => ['day', 'count', 'money', 'label'].map(textOf);

describe('EverykitProvider', () => {
  it('follows the digits and the month names while the app runs', async () => {
    await render(<App locale="ar" labels={arabicLabels} numerals="arab" monthNames="levant" />);
    expect(shown()).toEqual(['١٤ كانون الثاني', '١٬٢٥٠', '٩٫٥٠\u00a0€', 'الصفحة ٣ من ١٢']);

    await screen.rerender(
      <App locale="ar" labels={arabicLabels} numerals="latn" monthNames="gulf" />,
    );
    expect(shown()).toEqual(['14 يناير', '1,250', '9.50\u00a0€', 'الصفحة 3 من 12']);

    await screen.rerender(
      <App locale="ar" labels={arabicLabels} numerals="arab" monthNames="maghreb" />,
    );
    expect(shown()).toEqual(['١٤ جانفي', '١٬٢٥٠', '٩٫٥٠\u00a0€', 'الصفحة ٣ من ١٢']);
  });

  it('writes Arabic digits in another language when asked', async () => {
    await render(<App locale="en-GB" numerals="arab" monthNames="levant" />);
    const [day, count, , label] = shown();
    expect([day, count, label]).toEqual(['١٤ January', '١٬٢٥٠', 'Page ٣ of ١٢']);
  });

  it('leaves both to the locale', async () => {
    await render(<App locale="ar-EG" />);
    expect(shown()).toEqual(['١٤ يناير', '١٬٢٥٠', '٩٫٥٠\u00a0€', 'Page ٣ of ١٢']);
  });
});
