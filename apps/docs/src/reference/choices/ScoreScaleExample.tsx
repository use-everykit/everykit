import { useState, type FC } from 'react';

import { ScoreScale } from '@everykit/ui';

const ScoreScaleExample: FC = () => {
  const [score, setScore] = useState<number>();

  return (
    <ScoreScale
      label="Would you recommend our swimming course to a friend?"
      value={score}
      lowest="never"
      highest="I already have"
      onChange={setScore}
    />
  );
};

export { ScoreScaleExample };
