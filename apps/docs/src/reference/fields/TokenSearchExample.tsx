import { useState, type FC } from 'react';

import { TokenSearch, type SearchToken } from '@everykit/ui';

const FILTERS: readonly SearchToken[] = [
  { name: 'from', value: 'Amara', icon: 'user' },
  { name: 'from', value: 'Tomasz', icon: 'user' },
  { name: 'has', value: 'photo', icon: 'image' },
  { name: 'in', value: 'June', icon: 'calendar' },
];

const TokenSearchExample: FC = () => {
  const [query, setQuery] = useState<string>('');
  const [tokens, setTokens] = useState<readonly SearchToken[]>(FILTERS.slice(0, 1));

  return (
    <TokenSearch
      label="Search messages"
      value={query}
      onChange={setQuery}
      tokens={tokens}
      onTokensChange={setTokens}
      offers={FILTERS}
    />
  );
};

export { TokenSearchExample };
