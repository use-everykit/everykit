import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { fields, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/fields';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(fields).map(({ name }) => ({ name: slugOf(name) }));

const FieldScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={fields} slug={name} api={api} details={details} examples={examples} />
  );
};

export { FieldScreen as default, generateStaticParams };
