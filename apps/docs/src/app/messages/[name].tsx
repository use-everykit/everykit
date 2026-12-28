import { useLocalSearchParams } from 'expo-router';
import { type FC } from 'react';

import { messages, pagesOf, slugOf } from '@/catalog';
import { ReferencePage } from '@/components';
import { api, details, examples } from '@/reference/messages';

const generateStaticParams = (): readonly { readonly name: string }[] =>
  pagesOf(messages).map(({ name }) => ({ name: slugOf(name) }));

const MessageScreen: FC = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ReferencePage group={messages} slug={name} api={api} details={details} examples={examples} />
  );
};

export { generateStaticParams, MessageScreen as default };
