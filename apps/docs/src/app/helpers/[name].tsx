import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { helpers, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/helpers';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(helpers).map(({ name }) => ({ name: slugOf(name) }));

const HelperScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={helpers} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, HelperScreen as default };
