import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Text } from '@everykit/ui';

import { addressOf } from '@/catalog';
import { Code, Prose } from '@/components';

import { Devices } from './Devices';

interface HeroProps {
  readonly componentCount: number;
  readonly iconCount: number;
}

const Hero: FC<HeroProps> = ({ componentCount, iconCount }) => (
  <div className="hero">
    <View style={styles.words}>
      <h1 className="hero-title">One UI library for every screen you build for</h1>
      <Prose size="large" color="muted">
        {`${componentCount} React Native components and ${iconCount} icons for Expo apps and apps without Expo. They run on phones, tablets, computers, TVs and watches.`}
      </Prose>
      <View style={styles.actions}>
        <Button {...{ href: addressOf('/guides/new-project') }} role="link" size="large">
          Start a new project
        </Button>
        <Button
          {...{ href: addressOf('/guides/existing-app') }}
          role="link"
          size="large"
          variant="secondary"
        >
          Add it to your app
        </Button>
      </View>
      <View style={styles.install}>
        <Text variant="small" color="muted">
          In an Expo app, this one line installs it:
        </Text>
        <Code title="Terminal">
          npx expo install @everykit/ui react-native-svg react-native-safe-area-context
        </Code>
      </View>
    </View>
    <Devices />
  </div>
);

const styles = StyleSheet.create({
  words: { gap: 24, minWidth: 0 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  install: { gap: 8 },
});

export { Hero };
