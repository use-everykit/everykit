import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { actions, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/actions';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(actions).map(({ name }) => ({ name: slugOf(name) }));

const ActionScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={actions} slug={name} api={api} details={details} examples={examples} />
  );
};

export { ActionScreen as default, generateStaticParams };
