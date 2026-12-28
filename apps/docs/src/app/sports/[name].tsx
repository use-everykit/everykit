import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { pagesOf, slugOf, sports } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/sports';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(sports).map(({ name }) => ({ name: slugOf(name) }));

const SportScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={sports} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, SportScreen as default };
