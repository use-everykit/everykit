import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { dates, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/dates';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(dates).map(({ name }) => ({ name: slugOf(name) }));

const DateScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={dates} slug={name} api={api} details={details} examples={examples} />
  );
};

export { DateScreen as default, generateStaticParams };
