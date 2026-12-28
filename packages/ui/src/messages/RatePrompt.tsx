import { useState, type FC } from 'react';

import { Button } from '../actions';
import { Text } from '../base';
import { Rating } from '../choices';
import { Card } from '../content';
import { TextField } from '../fields';
import { useLabels } from '../theme';

interface RatePromptProps {
  readonly title: string;
  /** After four or five stars. Opens the store. */
  readonly onReview: () => void;
  /** After fewer stars. */
  readonly onFeedback: (stars: number, text: string) => void;
  readonly onNeverAsk: () => void;
}

const HAPPY: number = 4;

const RatePrompt: FC<RatePromptProps> = ({ title, onReview, onFeedback, onNeverAsk }) => {
  const labels = useLabels();
  const [stars, setStars] = useState<number>(0);
  const [text, setText] = useState<string>('');

  return (
    <Card>
      <Text variant="heading">{title}</Text>
      <Rating label={labels.rating} value={stars} onChange={setStars} />
      {stars >= HAPPY && (
        <>
          <Text>{labels.rateHigh}</Text>
          <Button onPress={onReview}>{labels.writeReview}</Button>
        </>
      )}
      {stars > 0 && stars < HAPPY && (
        <>
          <TextField label={labels.rateLow} value={text} onChange={setText} lines={3} />
          <Button disabled={text.trim() === ''} onPress={() => onFeedback(stars, text.trim())}>
            {labels.sendFeedback}
          </Button>
        </>
      )}
      <Button variant="plain" onPress={onNeverAsk}>
        {labels.neverAsk}
      </Button>
    </Card>
  );
};

export { RatePrompt, type RatePromptProps };
