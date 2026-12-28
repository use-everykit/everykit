import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Notice, Text } from '../base';
import { useLabels } from '../theme';
import { BirthDateField } from './BirthDateField';
import { useToday } from './clock';
import { yearsBetween } from './day';

interface AgeCheckProps {
  /** The question, such as "When were you born?". */
  readonly label: string;
  readonly minAge: number;
  /** What happens to people who are too young, such as "A parent joins with you". */
  readonly youngText: string;
  /** The button for them, such as "Ask a parent". */
  readonly youngAction: string;
  /** Such as what happens to the date. */
  readonly hint?: string;
  /** Gets the answer and not the date, so that the app has nothing to keep. */
  readonly onResult: (isOldEnough: boolean) => void;
  readonly today?: string;
}

const AgeCheck: FC<AgeCheckProps> = ({
  label,
  minAge,
  youngText,
  youngAction,
  hint,
  onResult,
  today: givenToday,
}) => {
  const labels = useLabels();
  const today = useToday(givenToday);
  const [birthDate, setBirthDate] = useState<string | undefined>(undefined);

  const isKnown = birthDate !== undefined && today !== undefined && birthDate <= today;
  const isOldEnough = isKnown && yearsBetween(birthDate, today) >= minAge;
  const isTooYoung = isKnown && !isOldEnough;

  return (
    <View style={styles.check}>
      <BirthDateField
        label={label}
        value={birthDate}
        onChange={setBirthDate}
        {...(givenToday !== undefined && { today: givenToday })}
      />
      {isTooYoung && <Notice icon="users">{youngText}</Notice>}
      {hint !== undefined && (
        <Text variant="small" color="muted">
          {hint}
        </Text>
      )}
      <Button disabled={!isKnown} onPress={() => onResult(isOldEnough)}>
        {isTooYoung ? youngAction : labels.next}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  check: { gap: 14 },
});

export { AgeCheck, type AgeCheckProps };
