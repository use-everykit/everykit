import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Text } from '../base';
import { useLabels } from '../theme';

interface NothingFoundProps {
  readonly query: string;
  /** Searches that do find something. */
  readonly suggestions?: readonly string[];
  readonly onPick?: (suggestion: string) => void;
}

const NothingFound: FC<NothingFoundProps> = ({ query, suggestions = [], onPick }) => {
  const labels = useLabels();

  return (
    <View style={styles.page}>
      <View role="status">
        <Text variant="heading">{labels.nothingFor(query)}</Text>
        {suggestions.length > 0 && <Text>{labels.maybeThese}</Text>}
      </View>
      <View style={styles.suggestions}>
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion}
            size="small"
            variant="secondary"
            onPress={() => onPick?.(suggestion)}
          >
            {suggestion}
          </Button>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});

export { NothingFound, type NothingFoundProps };
