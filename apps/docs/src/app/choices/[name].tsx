import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { choices, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/choices';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(choices).map(({ name }) => ({ name: slugOf(name) }));

const ChoiceScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={choices} slug={name} api={api} details={details} examples={examples} />
  );
};

export { ChoiceScreen as default, generateStaticParams };
