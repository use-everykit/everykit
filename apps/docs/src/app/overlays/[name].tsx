import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { overlays, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/overlays';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(overlays).map(({ name }) => ({ name: slugOf(name) }));

const OverlayScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={overlays} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, OverlayScreen as default };
