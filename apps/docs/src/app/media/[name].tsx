import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { media, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/media';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(media).map(({ name }) => ({ name: slugOf(name) }));

const MediaScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={media} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, MediaScreen as default };
