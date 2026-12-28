import { useState, type FC } from 'react';

import { LanguagePicker, type Language } from '@everykit/ui';

type Code = 'en' | 'es' | 'ar' | 'uk';

const LANGUAGES: readonly Language<Code>[] = [
  { value: 'en', label: 'English', translation: 'English' },
  { value: 'es', label: 'Español', translation: 'Spanish' },
  { value: 'ar', label: 'العربية', translation: 'Arabic' },
  { value: 'uk', label: 'Українська', translation: 'Ukrainian' },
];

const LanguagePickerExample: FC = () => {
  const [language, setLanguage] = useState<Code>('es');

  return (
    <LanguagePicker label="Language" options={LANGUAGES} value={language} onChange={setLanguage} />
  );
};

export { LanguagePickerExample };
