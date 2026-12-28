import { useState, type FC } from 'react';

import { Answer } from '@everykit/ui';

type Coming = 'no' | 'maybe' | 'yes';

const AnswerExample: FC = () => {
  const [coming, setComing] = useState<Coming | undefined>(undefined);

  return (
    <Answer
      question="Practice on Thursday at 7 PM. Are you coming?"
      options={[
        { value: 'no', label: 'No', reply: { icon: 'x', title: 'You are not coming' } },
        {
          value: 'maybe',
          label: 'Maybe',
          reply: { icon: 'clock', title: 'Maybe', detail: 'We ask again on Wednesday.' },
        },
        {
          value: 'yes',
          label: 'Yes',
          reply: {
            icon: 'check',
            title: 'You are coming',
            detail: 'Nine others are too.',
            tone: 'good',
          },
        },
      ]}
      suggested="yes"
      value={coming}
      onChange={setComing}
    />
  );
};

export { AnswerExample };
