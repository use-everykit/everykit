import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatDay, Text, type Tone } from '../base';
import { useLabels, useLocale } from '../theme';
import { Tag } from './Tag';

type ChangeKind = 'new' | 'better' | 'fixed';

interface Change {
  readonly kind: ChangeKind;
  readonly text: string;
}

interface Release {
  readonly version: string;
  /** An ISO day. */
  readonly date: string;
  readonly changes: readonly Change[];
}

interface ChangeLogProps {
  readonly releases: readonly Release[];
}

const TONES: Readonly<Record<ChangeKind, Tone>> = {
  new: 'good',
  better: 'note',
  fixed: 'neutral',
};

const ChangeLog: FC<ChangeLogProps> = ({ releases }) => {
  const labels = useLabels();
  const locale = useLocale();
  const names: Readonly<Record<ChangeKind, string>> = {
    new: labels.newInRelease,
    better: labels.better,
    fixed: labels.fixed,
  };

  return (
    <View style={styles.log}>
      {releases.map(({ version, date, changes }) => (
        <View key={version} style={styles.release}>
          <View style={styles.header}>
            <Text variant="title">{version}</Text>
            <Text variant="small" color="muted">
              {formatDay(date, locale)}
            </Text>
          </View>
          {changes.map(({ kind, text }) => (
            <View key={text} style={styles.change}>
              <View style={styles.kind}>
                <Tag tone={TONES[kind]}>{names[kind]}</Tag>
              </View>
              <Text style={styles.text}>{text}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  log: { gap: 26 },
  release: { gap: 11 },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 10 },
  change: { flexDirection: 'row', gap: 12 },
  kind: { minWidth: 78 },
  text: { flex: 1, paddingTop: 2 },
});

export { ChangeLog, type Change, type ChangeKind, type ChangeLogProps, type Release };
