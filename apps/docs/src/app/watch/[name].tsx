import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { pagesOf, slugOf, watch } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/watch';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(watch).map(({ name }) => ({ name: slugOf(name) }));

const WatchScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={watch} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, WatchScreen as default };
