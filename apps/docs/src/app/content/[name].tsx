import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { content, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/content';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(content).map(({ name }) => ({ name: slugOf(name) }));

const ContentScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={content} slug={name} api={api} details={details} examples={examples} />
  );
};

export { ContentScreen as default, generateStaticParams };
