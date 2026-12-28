import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { hooks, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/hooks';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(hooks).map(({ name }) => ({ name: slugOf(name) }));

const HookScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={hooks} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, HookScreen as default };
