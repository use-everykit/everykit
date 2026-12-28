import { useRouter } from 'expo-router';
import { type FC } from 'react';

import { WatchChoice, WatchList, WatchRow, WatchScreen, type Option } from '@everykit/ui';

import { changeLanguage, useLanguage, useText, watchHomeText, type Language } from '@/i18n';

import { type WatchPage, type WatchSection } from './types';
import { WATCH_SECTIONS } from './watchSections';

const LANGUAGES: readonly Option<Language>[] = [
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
];

const PageRow: FC<{ readonly page: WatchPage }> = ({ page: { name, icon, text } }) => {
  const router = useRouter();
  const { title } = useText(text);

  return <WatchRow icon={icon} title={title} onPress={() => router.push(`/watch/${name}`)} />;
};

const Section: FC<{ readonly section: WatchSection }> = ({ section: { text, pages } }) => {
  const { title } = useText(text);

  return (
    <WatchList title={title}>
      {pages.map((page) => (
        <PageRow key={page.name} page={page} />
      ))}
    </WatchList>
  );
};

/** What the gallery opens with on a watch. */
const WatchHome: FC = () => {
  const text = useText(watchHomeText);

  return (
    <WatchScreen showsTime title="Everykit">
      {WATCH_SECTIONS.map((section, index) => (
        <Section key={index} section={section} />
      ))}
      <WatchChoice
        label={text.language}
        options={LANGUAGES}
        value={useLanguage()}
        onChange={changeLanguage}
      />
    </WatchScreen>
  );
};

export { WatchHome };
