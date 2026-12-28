import { useEffect, useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Group, Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Button, type ButtonProps } from './Button';

interface AskButtonProps extends Pick<ButtonProps, 'children' | 'disabled' | 'icon' | 'variant'> {
  readonly question: string;
  /** What happens on yes, such as "Yes, cancel". */
  readonly action: string;
  /** What the way out says. "Cancel" when left out. */
  readonly keep?: string;
  readonly danger?: boolean;
  readonly onConfirm: () => void;
}

const Question: FC<Pick<AskButtonProps, 'question'>> = ({ question }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.question, place, { backgroundColor: colors.surface }]}>
      <Text>{question}</Text>
    </View>
  );
};

/** Asks for a second press in its own place, where a dialog would be too much. */
const AskButton: FC<AskButtonProps> = ({
  children,
  question,
  action,
  keep,
  danger = false,
  onConfirm,
  variant = 'outline',
  ...buttonProps
}) => {
  const labels = useLabels();
  const button = useRef<HostInstance>(null);
  const wasAsked = useRef<boolean>(false);
  const [isAsking, setIsAsking] = useState<boolean>(false);

  const answer = (isConfirmed: boolean): void => {
    setIsAsking(false);
    if (isConfirmed) onConfirm();
  };

  // The pressed button is gone, and the focus of a keyboard would go with it.
  useEffect(() => {
    if (isAsking || wasAsked.current) button.current?.focus();
    wasAsked.current = isAsking;
  }, [isAsking]);

  if (!isAsking) {
    return (
      <Button {...buttonProps} ref={button} variant={variant} onPress={() => setIsAsking(true)}>
        {children}
      </Button>
    );
  }

  return (
    <Group role="group" aria-label={question} aria-live="polite">
      <Question question={question} />
      <Group direction="row" equal>
        <Button ref={button} variant="secondary" onPress={() => answer(false)}>
          {keep ?? labels.cancel}
        </Button>
        <Button variant={danger ? 'danger' : 'primary'} onPress={() => answer(true)}>
          {action}
        </Button>
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  question: { minHeight: 62, justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 11 },
});

export { AskButton, type AskButtonProps };
