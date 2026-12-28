import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface ListEndProps {
  readonly title: string;
  readonly text?: string;
  readonly onBackToTop?: () => void;
}

const ListEnd: FC<ListEndProps> = ({ title, text, onBackToTop }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const line = <View style={[styles.line, { backgroundColor: colors.tint }]} />;

  return (
    <View style={styles.end}>
      <View style={styles.finish}>
        {line}
        <Icon name="flag" />
        {line}
      </View>
      <View>
        <Text weight="semibold" style={styles.centered}>
          {title}
        </Text>
        {text !== undefined && <Text style={styles.centered}>{text}</Text>}
      </View>
      {onBackToTop !== undefined && (
        <Button size="small" variant="secondary" onPress={onBackToTop}>
          {labels.backToTop}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  end: { alignItems: 'center', gap: 10, paddingVertical: 16 },
  finish: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: 5, borderRadius: 3 },
  centered: { textAlign: 'center' },
});

export { ListEnd, type ListEndProps };
