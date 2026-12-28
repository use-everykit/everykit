import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text } from '../base';
import { Card } from '../content';
import { TextField } from '../fields';
import { Icon } from '../icons';
import { useLabels } from '../theme';

interface Consequence {
  readonly text: string;
  /** For the things that stay. */
  readonly isKept?: boolean;
}

interface TypeToConfirmProps {
  readonly title: string;
  readonly text?: string;
  readonly consequences?: readonly Consequence[];
  /** What has to be typed. Capital letters do not matter. */
  readonly word: string;
  readonly action: string;
  readonly onConfirm: () => void;
}

const simplified = (text: string): string => text.trim().toLowerCase();

/** For things that cannot be taken back. */
const TypeToConfirm: FC<TypeToConfirmProps> = ({
  title,
  text,
  consequences = [],
  word,
  action,
  onConfirm,
}) => {
  const labels = useLabels();
  const [typed, setTyped] = useState<string>('');

  return (
    <Group>
      <Card>
        <Text variant="heading">{title}</Text>
        {text !== undefined && <Text>{text}</Text>}
        {consequences.map((consequence) => (
          <View key={consequence.text} style={styles.consequence}>
            <View style={styles.mark}>
              <Icon
                name={consequence.isKept === true ? 'check' : 'x'}
                size={19}
                color={consequence.isKept === true ? 'good' : 'bad'}
              />
            </View>
            <Text style={styles.text}>{consequence.text}</Text>
          </View>
        ))}
      </Card>
      <Card>
        <TextField
          label={labels.typeToGoOn(word)}
          value={typed}
          onChange={setTyped}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
        />
      </Card>
      <Button
        variant="danger"
        disabled={simplified(typed) !== simplified(word)}
        onPress={onConfirm}
      >
        {action}
      </Button>
    </Group>
  );
};

const styles = StyleSheet.create({
  consequence: { flexDirection: 'row', gap: 10 },
  mark: { paddingTop: 2.5 },
  text: { flex: 1 },
});

export { TypeToConfirm, type Consequence, type TypeToConfirmProps };
