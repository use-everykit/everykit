import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { base, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/base';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(base).map(({ name }) => ({ name: slugOf(name) }));

const BaseScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return <ReferencePage group={base} slug={name} api={api} details={details} examples={examples} />;
};

export { BaseScreen as default, generateStaticParams };
