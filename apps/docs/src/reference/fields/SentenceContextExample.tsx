import { useContext, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, SentenceContext, Text } from '@everykit/ui';

interface TermProps {
  readonly children: string;
  readonly onPress: () => void;
}

const Term: FC<TermProps> = ({ children, onPress }) => {
  const sentence = useContext(SentenceContext);

  return (
    <Pressable role="button" onPress={onPress}>
      <Text color="primary" style={[sentence, styles.term]}>
        {children}
      </Text>
    </Pressable>
  );
};

const SentenceContextExample: FC = () => {
  const [isExplained, setIsExplained] = useState<boolean>(false);

  return (
    <View style={styles.recipe}>
      <SentenceContext value={styles.step}>
        <Text style={styles.step}>
          Shape the loaf and let it <Term onPress={() => setIsExplained(!isExplained)}>proof</Term>{' '}
          overnight in the fridge.
        </Text>
      </SentenceContext>
      {isExplained && <Text color="muted">Proofing is the last rise before the oven.</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  recipe: { gap: 12 },
  step: { fontSize: 22, lineHeight: 32 },
  term: { textDecorationLine: 'underline' },
});

export { SentenceContextExample };
