import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Link, Text } from '@everykit/ui';

const LinkExample: FC = () => {
  const [isShown, setIsShown] = useState<boolean>(false);

  return (
    <View style={styles.page}>
      <Text>
        By booking you accept the <Link href="https://example.com/terms">house rules</Link> of the
        cabin. Changed your mind? See{' '}
        <Link href="https://example.com/refunds" onPress={() => setIsShown(!isShown)}>
          how refunds work
        </Link>
        .
      </Text>
      {isShown && (
        <Text variant="small" color="muted">
          Cancel up to 5 days before arrival and you get everything back.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 10 },
});

export { LinkExample };
