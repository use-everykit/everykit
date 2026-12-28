import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { pagesOf, slugOf, work } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/work';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(work).map(({ name }) => ({ name: slugOf(name) }));

const WorkScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return <ReferencePage group={work} slug={name} api={api} details={details} examples={examples} />;
};

export { generateStaticParams, WorkScreen as default };
