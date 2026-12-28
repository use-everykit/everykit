import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  drawings,
  EverykitProvider,
  Segments,
  Text,
  themes,
  type Theme,
  type ThemeName,
} from '@everykit/ui';

import { Prose } from '@/components';
import { siteTheme, useScheme } from '@/theme';

import { Bakery } from './Bakery';
import { Charts } from './Charts';
import { DailyLife } from './DailyLife';
import { Forms } from './Forms';
import { IconWall } from './IconWall';
import { Media } from './Media';
import { Messages } from './Messages';
import { Screens } from './Screens';
import { Subject } from './Subject';
import { Travel } from './Travel';
import { TwoLanguages } from './TwoLanguages';
import { Watches } from './Watches';

const ICON_COUNT: number = Object.keys(drawings).length;

const THEMES: readonly { readonly value: ThemeName; readonly label: string }[] = [
  { value: 'aubergine', label: 'Aubergine' },
  { value: 'harbour', label: 'Harbour' },
  { value: 'moss', label: 'Moss' },
  { value: 'brick', label: 'Brick' },
];

/** Parts that work, in the theme that the visitor picks. */
const Examples: FC = () => {
  const scheme = useScheme();
  const [name, setName] = useState<ThemeName>('aubergine');
  const theme: Theme =
    name === 'aubergine' ? siteTheme : { ...themes[name], fonts: siteTheme.fonts };

  return (
    <EverykitProvider theme={theme} scheme={scheme}>
      <View style={styles.examples}>
        <View style={styles.intro}>
          <Text weight="semibold" role="heading" aria-level={2} style={styles.title}>
            Try the components
          </Text>
          <Prose size="large" color="muted">
            Everything below is live. Pick a theme and all of it changes color.
          </Prose>
        </View>
        <div className="theme-bar">
          <View style={styles.themes}>
            <Segments
              label="Theme of the examples"
              options={THEMES}
              value={name}
              onChange={setName}
            />
          </View>
        </div>
        <View style={styles.subjects}>
          <Bakery />
          <Subject
            title="Whole screens"
            text="A booking, a bank account and a group chat. All the controls work, so press them."
          >
            <Screens />
          </Subject>
          <Subject
            title="Forms and choices"
            text="[Fields](/fields) format and check what people type. [Choices](/choices) let them pick."
          >
            <Forms />
          </Subject>
          <Subject
            title="Charts"
            text="Press a bar or a point to read its value. See [all charts](/charts)."
          >
            <Charts />
          </Subject>
          <Subject
            title="Travel and delivery"
            text="Tickets, timetables, weather and parcels, from the group [Places](/places)."
          >
            <Travel />
          </Subject>
          <Subject
            title="Music and audio"
            text="Players for songs, voice notes and podcasts. See [Media](/media)."
          >
            <Media />
          </Subject>
          <Subject
            title="Health, sports and work"
            text="Bigger parts for one job each. See [Health](/health), [Sports](/sports) and [Work](/work)."
          >
            <DailyLife />
          </Subject>
          <Subject
            title="Messages and overlays"
            text="Press Dialog, Sheet or another row to open it. See [Overlays](/overlays) and [Messages](/messages)."
          >
            <Messages />
          </Subject>
          <Subject
            title="On a watch"
            text="Components for the small round screens of Wear OS. See [Watch](/watch)."
          >
            <Watches />
          </Subject>
          <Subject
            title="In Arabic too"
            text="The same component twice, with another language and direction. See [Languages](/guides/languages)."
          >
            <TwoLanguages theme={theme} />
          </Subject>
          <Subject
            title="Icons"
            text={`${ICON_COUNT} icons, each as a line, tinted or solid. [Search them all](/guides/icons).`}
          >
            <IconWall />
          </Subject>
        </View>
      </View>
    </EverykitProvider>
  );
};

const styles = StyleSheet.create({
  examples: { gap: 20 },
  intro: { gap: 12 },
  title: { fontSize: 40, lineHeight: 46, letterSpacing: -1 },
  themes: { maxWidth: 480 },
  subjects: { gap: 72 },
});

export { Examples };
