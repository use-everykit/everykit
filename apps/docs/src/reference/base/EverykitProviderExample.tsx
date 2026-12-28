import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  arabicLabels,
  DateField,
  EverykitProvider,
  Segments,
  Stepper,
  themes,
  useTheme,
  type Option,
} from '@everykit/ui';

type Language = 'en' | 'ar';

const LANGUAGES: readonly Option<Language>[] = [
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
];

const EverykitProviderExample: FC = () => {
  const { scheme } = useTheme();
  const [language, setLanguage] = useState<Language>('ar');
  const [day, setDay] = useState<string>('2026-05-14');
  const [nights, setNights] = useState<number>(3);
  const isArabic = language === 'ar';

  return (
    <View style={styles.page}>
      <Segments label="Language" options={LANGUAGES} value={language} onChange={setLanguage} />
      <EverykitProvider
        theme={themes.harbour}
        scheme={scheme}
        locale={language}
        direction={isArabic ? 'rtl' : 'ltr'}
        {...(isArabic && { labels: arabicLabels })}
      >
        <DateField label={isArabic ? 'الوصول' : 'Arrival'} value={day} onChange={setDay} />
        <Stepper label={isArabic ? 'الليالي' : 'Nights'} value={nights} onChange={setNights} />
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
});

export { EverykitProviderExample };
