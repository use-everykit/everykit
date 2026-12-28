import { useState, type FC } from 'react';

import { JobPost } from '@everykit/ui';

const JobPostExample: FC = () => {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [hasApplied, setHasApplied] = useState<boolean>(false);

  return (
    <JobPost
      title="Bike mechanic"
      company="Spoke & Chain, Portland"
      facts={[
        { term: 'Pay', detail: '$26 an hour' },
        { term: 'Hours', detail: '32 a week' },
      ]}
      text="You repair city bikes and cargo bikes in a workshop with three other people. We pay for the training on electric motors."
      note="Open until May 7"
      saved={isSaved}
      onSavedChange={setIsSaved}
      applied={hasApplied}
      onApply={() => setHasApplied(true)}
    />
  );
};

export { JobPostExample };
