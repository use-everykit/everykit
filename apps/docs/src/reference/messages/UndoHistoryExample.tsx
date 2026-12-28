import { useState, type FC } from 'react';

import { UndoHistory, type HistoryStep } from '@everykit/ui';

const STEPS: readonly HistoryStep[] = [
  { id: 'text', label: 'Added a caption' },
  { id: 'warm', label: 'Made the colors warmer' },
  { id: 'crop', label: 'Cropped to a square' },
  { id: 'open', label: 'Opened the photo' },
];

const UndoHistoryExample: FC = () => {
  const [step, setStep] = useState<string>('warm');

  return <UndoHistory steps={STEPS} current={step} onChange={setStep} />;
};

export { UndoHistoryExample };
