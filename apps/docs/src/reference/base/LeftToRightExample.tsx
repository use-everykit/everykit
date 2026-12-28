import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, EverykitProvider, LeftToRight, Text, useTheme } from '@everykit/ui';

const DOORS: readonly string[] = ['A', 'B', 'C'];

const LeftToRightExample: FC = () => {
  const { scheme } = useTheme();
  const [door, setDoor] = useState<string>('A');

  return (
    <EverykitProvider scheme={scheme} locale="ar" direction="rtl">
      <View style={styles.page}>
        <Text variant="heading">اختر المدخل</Text>
        <LeftToRight style={styles.doors}>
          {DOORS.map((name) => (
            <Button
              key={name}
              variant={name === door ? 'primary' : 'secondary'}
              onPress={() => setDoor(name)}
            >
              {name}
            </Button>
          ))}
        </LeftToRight>
        <Text color="muted">{`المدخل ${door}`}</Text>
      </View>
    </EverykitProvider>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
  doors: { flexDirection: 'row', gap: 8 },
});

export { LeftToRightExample };
