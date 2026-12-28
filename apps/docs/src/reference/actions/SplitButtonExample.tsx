import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { SplitButton, Text } from '@everykit/ui';

const SplitButtonExample: FC = () => {
  const [status, setStatus] = useState<string>('Draft, not sent yet');

  return (
    <View style={styles.page}>
      <Text color="muted">{status}</Text>
      <SplitButton
        icon="send"
        optionsLabel="Other ways to send"
        options={[
          {
            label: 'Tomorrow at 8:00',
            icon: 'clock',
            onPress: () => setStatus('Goes out tomorrow at 8:00'),
          },
          {
            label: 'Send without sound',
            icon: 'moon',
            onPress: () => setStatus('Sent without sound'),
          },
        ]}
        onPress={() => setStatus('Sent')}
      >
        Send
      </SplitButton>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { SplitButtonExample };
