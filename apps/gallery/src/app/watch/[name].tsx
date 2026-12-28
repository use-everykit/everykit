import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { type FC } from 'react';

import { isWatch } from '@everykit/ui';

import { findWatchPage } from '@/watch';

/** One page of the gallery on a watch. Phones show them all on one page. */
const WatchPageScreen: FC = () => {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name: string }>();
  const page = findWatchPage(name);

  if (page === undefined || !isWatch) return <Redirect href={isWatch ? '/' : '/watch'} />;

  const goBack = (): void => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return <page.Screen onBack={goBack} />;
};

export { WatchPageScreen as default };
