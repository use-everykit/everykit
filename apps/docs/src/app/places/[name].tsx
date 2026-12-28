import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { pagesOf, places, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/places';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(places).map(({ name }) => ({ name: slugOf(name) }));

const PlaceScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={places} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, PlaceScreen as default };
