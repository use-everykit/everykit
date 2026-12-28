import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchDialog, WatchFrame, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const LAYOUT = `
import { Stack } from 'expo-router';
import { type FC } from 'react';

import { createTheme, EverykitProvider } from '@everykit/ui';

const theme = createTheme({ brand: '#4a1942' });

const RootLayout: FC = () => (
  <EverykitProvider theme={theme}>
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#000' } }} />
  </EverykitProvider>
);

export { RootLayout as default };
`;

const HOME = `
import { useRouter } from 'expo-router';
import { type FC } from 'react';

import { WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const HomeScreen: FC = () => {
  const router = useRouter();

  return (
    <WatchScreen showsTime title="Kitchen">
      <WatchList>
        <WatchRow icon="mic" title="Memo" onPress={() => router.push('/memo')} />
        <WatchRow icon="flame" title="Oven" value="230°" />
      </WatchList>
    </WatchScreen>
  );
};

export { HomeScreen as default };
`;

const MANIFEST = `
<manifest>
  <uses-feature android:name="android.hardware.type.watch" />

  <application>
    <meta-data
      android:name="com.google.android.wearable.standalone"
      android:value="true" />
  </application>
</manifest>
`;

const MEMO = `
import { useRouter } from 'expo-router';
import { useState, type FC } from 'react';

import { WatchDialog, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const MemoScreen: FC = () => {
  const router = useRouter();
  const [isAsking, setIsAsking] = useState<boolean>(false);

  return (
    <>
      <WatchScreen showsTime title="Memo" onBack={router.back}>
        <WatchList>
          <WatchRow icon="mic" title="Tuesday" value="0:42" />
          <WatchRow icon="trash" title="Delete" onPress={() => setIsAsking(true)} />
        </WatchList>
      </WatchScreen>
      <WatchDialog
        danger
        open={isAsking}
        title="Delete the memo?"
        onClose={() => setIsAsking(false)}
        onConfirm={router.back}
      />
    </>
  );
};

export { MemoScreen as default };
`;

const BACK_BUTTON = `
import android.content.pm.PackageManager
import android.os.Build
import androidx.activity.addCallback

private val needsBackCallback: Boolean by lazy {
  Build.VERSION.SDK_INT < 36 && packageManager.hasSystemFeature(PackageManager.FEATURE_WATCH)
}

override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(null)
  if (needsBackCallback) {
    onBackPressedDispatcher.addCallback(this) {
      isEnabled = false
      onBackPressed()
      isEnabled = true
    }
  }
}

override fun invokeDefaultOnBackPressed() {
  if (needsBackCallback) finish() else super.invokeDefaultOnBackPressed()
}
`;

const Memo: FC = () => {
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [isDeleted, setIsDeleted] = useState<boolean>(false);

  return (
    <WatchFrame>
      <WatchScreen title="Memo">
        <WatchList>
          {!isDeleted && <WatchRow icon="mic" title="Tuesday" value="0:42" />}
          {isDeleted ? (
            <WatchRow icon="undo" title="Restore" onPress={() => setIsDeleted(false)} />
          ) : (
            <WatchRow icon="trash" title="Delete" onPress={() => setIsAsking(true)} />
          )}
        </WatchList>
      </WatchScreen>
      <WatchDialog
        danger
        open={isAsking}
        title="Delete the memo?"
        onClose={() => setIsAsking(false)}
        onConfirm={() => setIsDeleted(true)}
      />
    </WatchFrame>
  );
};

const WearOsScreen: FC = () => (
  <Guide path="/platforms/wear-os">
    <Section title="What a watch app looks like">
      <View style={styles.sample}>
        <Memo />
      </View>
      <Prose>
        The components whose names start with `Watch` are made for a wrist. They are listed under
        [Watch](/watch). A watch does not run the app of the phone. It needs an Android app of its
        own, which can share code with it.
      </Prose>
    </Section>
    <Section title="Start a new watch app">
      <Step number={1} title="Get a watch">
        <Prose>
          In [Android Studio](https://developer.android.com/studio), open Device Manager and make a
          virtual Wear OS watch, or connect a real one.
        </Prose>
      </Step>
      <Step number={2} title="Create the project">
        <Code title="Terminal">
          {`
npx create-expo-app@latest bakery-watch
cd bakery-watch
npm run reset-project
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
`}
        </Code>
      </Step>
      <Step number={3} title="Draw two pages">
        <Code title="src/app/_layout.tsx">{LAYOUT}</Code>
        <Code title="src/app/index.tsx">{HOME}</Code>
        <Code title="src/app/memo.tsx">{MEMO}</Code>
      </Step>
      <Step number={4} title="Make the Android project">
        <Code title="Terminal">npx expo prebuild --platform android</Code>
        <Prose>
          You change two files of it in the next steps. Remove `/android` from `.gitignore` and
          commit the folder, because running `prebuild` with `--clean` later would undo the changes.
        </Prose>
      </Step>
      <Step number={5} title="Mark it as a watch app">
        <Prose>
          Add these two entries to the ones that are there. The second says that the app works
          without a phone nearby.
        </Prose>
        <Code title="android/app/src/main/AndroidManifest.xml">{MANIFEST}</Code>
      </Step>
      <Step number={6} title="Fix the back button">
        <Prose>
          On Wear OS 5 the back button closes the app from any page, because React Native listens
          for it only from Android 16. Add this to `MainActivity.kt`, to the functions that are
          there. The button then goes back one page, and closes the app on the first.
        </Prose>
        <Code title="MainActivity.kt">{BACK_BUTTON}</Code>
      </Step>
      <Step number={7} title="Run it">
        <Code title="Terminal">npx expo run:android</Code>
      </Step>
    </Section>
    <Section title="Add a watch app to a phone app">
      <Prose>
        Make the watch project beside the phone project and import what both need from a shared
        folder, as in [One codebase for all of them](/guides/new-project). Give both the same
        `android.package` in `app.json`, so that the Play Store offers them as one app. In shared
        code, [isWatch](/helpers/is-watch) tells them apart.
      </Prose>
    </Section>
    <Section title="Round screens and the crown">
      <Bullets
        items={[
          '[WatchScreen](/watch/watch-screen) scrolls with the crown and keeps its first and last row clear of a round edge.',
          'On a page with a value to set, the crown turns that value and a finger scrolls.',
          'React Native cannot tell whether a screen is round. One that is as wide as it is high counts as round. Pass `round={false}` on a square watch.',
          'Pages are black, with the dark colors of your theme.',
        ]}
      />
    </Section>
    <Section title="Going back">
      <Prose>
        Pass `onBack` on every page but the first. Wear OS closes the whole app on a swipe to the
        right, and `onBack` makes that swipe go back a page instead.
      </Prose>
    </Section>
    <Section title="Timers">
      <Prose>
        [WatchTimer](/watch/watch-timer), [WatchStopwatch](/watch/watch-stopwatch),
        [WatchWorkout](/watch/watch-workout) and [WatchBreathing](/watch/watch-breathing) store when
        they were started and read the rest from the clock. They are right after the watch has
        slept, and after the app was closed if you keep the value in storage. No code runs while a
        watch sleeps, so plan a notification for the end of a timer.
      </Prose>
    </Section>
    <Section title="What is not included">
      <Prose>
        Tiles, complications and watch faces that people can wear need native code or a file in the
        Watch Face Format. [WatchFace](/watch/watch-face) is a picture of a face for a page of your
        app.
      </Prose>
      <Prose>
        The watch parts have been tested on a round Wear OS 5 emulator, not yet on a real watch or
        with a screen reader.
      </Prose>
    </Section>
  </Guide>
);

const styles = StyleSheet.create({
  sample: { alignItems: 'center' },
});

export { WearOsScreen as default };
