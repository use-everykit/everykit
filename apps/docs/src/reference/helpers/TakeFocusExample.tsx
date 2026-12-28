import { useEffect, useRef, useState, type FC } from 'react';
import { type HostInstance } from 'react-native';

import { Button, Card, Group, takeFocus, Text } from '@everykit/ui';

interface QuestionProps {
  readonly onAnswer: (isSure: boolean) => void;
}

const Question: FC<QuestionProps> = ({ onAnswer }) => {
  const keep = useRef<HostInstance>(null);

  useEffect(() => {
    if (keep.current !== null) takeFocus(keep.current);
  }, []);

  return (
    <Card>
      <Text>Delete the recording of the choir?</Text>
      <Group direction="row" equal>
        <Button ref={keep} variant="secondary" onPress={() => onAnswer(false)}>
          Keep it
        </Button>
        <Button variant="danger" onPress={() => onAnswer(true)}>
          Delete
        </Button>
      </Group>
    </Card>
  );
};

const TakeFocusExample: FC = () => {
  const [step, setStep] = useState<'start' | 'question' | 'deleted'>('start');

  if (step === 'question') {
    return <Question onAnswer={(isSure) => setStep(isSure ? 'deleted' : 'start')} />;
  }
  return step === 'start' ? (
    <Button variant="secondary" icon="trash" onPress={() => setStep('question')}>
      Delete recording
    </Button>
  ) : (
    <Button variant="secondary" icon="undo" onPress={() => setStep('start')}>
      Restore recording
    </Button>
  );
};

export { TakeFocusExample };
