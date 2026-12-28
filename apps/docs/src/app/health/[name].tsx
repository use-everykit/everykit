import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { health, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/health';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(health).map(({ name }) => ({ name: slugOf(name) }));

const HealthScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={health} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, HealthScreen as default };
