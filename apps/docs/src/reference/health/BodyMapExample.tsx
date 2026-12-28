import { useState, type FC } from 'react';

import { BodyMap, type BodyView, type Pains } from '@everykit/ui';

const BodyMapExample: FC = () => {
  const [view, setView] = useState<BodyView>('front');
  const [pains, setPains] = useState<Pains>({
    'front-right-knee': 'strong',
    'front-left-upper-arm': 'mild',
  });

  return <BodyMap view={view} onViewChange={setView} value={pains} onChange={setPains} />;
};

export { BodyMapExample };
