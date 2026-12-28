import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { navigation, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/navigation';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(navigation).map(({ name }) => ({ name: slugOf(name) }));

const NavigationScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={navigation} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, NavigationScreen as default };
