import { useState, type FC } from 'react';

import { Notice, RatePrompt } from '@everykit/ui';

const RatePromptExample: FC = () => {
  const [answer, setAnswer] = useState<string | undefined>(undefined);

  if (answer !== undefined) return <Notice icon="check">{answer}</Notice>;

  return (
    <RatePrompt
      title="How do you like the new route planner?"
      onReview={() => setAnswer('Open the store page here.')}
      onFeedback={(stars, text) => setAnswer(`${stars} of 5 stars: ${text}`)}
      onNeverAsk={() => setAnswer('We will not ask again.')}
    />
  );
};

export { RatePromptExample };
