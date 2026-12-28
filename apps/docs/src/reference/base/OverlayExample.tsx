import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Icon, Overlay, Text, useTheme } from '@everykit/ui';

const OverlayExample: FC = () => {
  const { colors } = useTheme();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const close = (): void => setIsOpen(false);

  return (
    <>
      <Button icon="trophy" onPress={() => setIsOpen(true)}>
        Finish the lesson
      </Button>
      <Overlay open={isOpen} onClose={close} label="Lesson finished">
        <View style={[styles.card, { backgroundColor: colors.canvas }]}>
          <Icon name="trophy" variant="tint" size={72} color="warn" />
          <Text variant="title">Lesson 12 done</Text>
          <Text color="muted" style={styles.text}>
            You knew 18 of 20 words. The other two come back tomorrow.
          </Text>
          <Button onPress={close}>Continue</Button>
        </View>
      </Overlay>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 320,
    maxWidth: '100%',
    alignItems: 'center',
    gap: 12,
    borderRadius: 28,
    padding: 28,
  },
  text: { textAlign: 'center' },
});

export { OverlayExample };
