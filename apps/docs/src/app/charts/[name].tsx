import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { charts, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/charts';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(charts).map(({ name }) => ({ name: slugOf(name) }));

const ChartScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={charts} slug={name} api={api} details={details} examples={examples} />
  );
};

export { ChartScreen as default, generateStaticParams };
