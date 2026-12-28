import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { CabinScreen } from './CabinScreen';
import { ChatScreen } from './ChatScreen';
import { MoneyScreen } from './MoneyScreen';
import { PhoneFrame } from './PhoneFrame';

const Screens: FC = () => (
  <View style={styles.phones}>
    <PhoneFrame label="Booking a cabin">
      <CabinScreen />
    </PhoneFrame>
    <PhoneFrame label="A bank account">
      <MoneyScreen />
    </PhoneFrame>
    <PhoneFrame label="A group chat">
      <ChatScreen />
    </PhoneFrame>
  </View>
);

const styles = StyleSheet.create({
  phones: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20 },
});

export { Screens };
