/** The first files of an app, which several guides show. */

const ROUTER_LAYOUT = `
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type FC } from 'react';

import { createTheme, EverykitProvider, useTheme } from '@everykit/ui';

const theme = createTheme({ brand: '#4a1942' });

const Pages: FC = () => {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        title: 'Bakery',
        contentStyle: { backgroundColor: colors.canvas },
        headerStyle: { backgroundColor: colors.canvas },
        headerTintColor: colors.ink,
      }}
    />
  );
};

const RootLayout: FC = () => (
  <EverykitProvider theme={theme}>
    <StatusBar style="auto" />
    <Pages />
  </EverykitProvider>
);

export { RootLayout as default };
`;

const APP = `
import { type FC } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { createTheme, EverykitProvider, useTheme } from '@everykit/ui';

import { OrderScreen } from './OrderScreen';

const theme = createTheme({ brand: '#4a1942' });

const Pages: FC = () => {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}>
      <OrderScreen />
    </SafeAreaView>
  );
};

const App: FC = () => (
  <SafeAreaProvider>
    <EverykitProvider theme={theme}>
      <Pages />
    </EverykitProvider>
  </SafeAreaProvider>
);

export default App;
`;

const ORDER_SCREEN = `
import { useState, type FC } from 'react';
import { View } from 'react-native';

import { Button, Stepper, TextField, useToast } from '@everykit/ui';

const OrderScreen: FC = () => {
  const showToast = useToast();
  const [name, setName] = useState<string>('');
  const [loaves, setLoaves] = useState<number>(2);

  return (
    <View style={{ gap: 16, padding: 20 }}>
      <TextField label="Your name" value={name} onChange={setName} />
      <Stepper label="Loaves" min={1} max={9} value={loaves} onChange={setLoaves} />
      <Button icon="check" onPress={() => showToast('Your bread is ordered')}>
        Order
      </Button>
    </View>
  );
};
`;

export { APP, ORDER_SCREEN, ROUTER_LAYOUT };
