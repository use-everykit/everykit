import { useState, type FC } from 'react';

import { TagsField } from '@everykit/ui';

const MOST: number = 5;

const TagsFieldExample: FC = () => {
  const [topics, setTopics] = useState<readonly string[]>(['Bread', 'Rye']);
  const isFull = topics.length > MOST;

  return (
    <TagsField
      label="Topics"
      value={topics}
      onChange={setTopics}
      placeholder="Add a topic"
      error={isFull ? `Remove ${topics.length - MOST} to publish.` : undefined}
      hint={`${topics.length} of ${MOST}. Put a comma after each one.`}
    />
  );
};

export { TagsFieldExample };
