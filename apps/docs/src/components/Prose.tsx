import { Fragment, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Link, Text, useTheme, type ColorName } from '@everykit/ui';

import { addressOf } from '@/catalog';

interface ProseProps {
  /** Takes `code` and [links](/guides/themes). */
  readonly children: string;
  readonly size?: 'usual' | 'large';
  readonly color?: ColorName;
}

interface BulletsProps {
  readonly items: readonly string[];
}

const PARTS = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/;
const LINK = /^\[(.+)\]\((.+)\)$/;

const Part: FC<{ readonly text: string }> = ({ text }) => {
  const { colors } = useTheme();
  if (text.startsWith('`')) {
    return (
      <Text color="onTint" style={[styles.code, { backgroundColor: colors.tint }]}>
        {text.slice(1, -1)}
      </Text>
    );
  }
  const [, label = '', href = ''] = LINK.exec(text) ?? [];
  if (href === '') return <Fragment>{text}</Fragment>;
  return <Link href={addressOf(href)}>{label}</Link>;
};

/** A paragraph. */
const Prose: FC<ProseProps> = ({ children, size = 'usual', color = 'ink' }) => (
  <Text color={color} style={[styles.text, size === 'large' && styles.large]}>
    {children.split(PARTS).map((text, index) => (
      <Part key={index} text={text} />
    ))}
  </Text>
);

const Bullets: FC<BulletsProps> = ({ items }) => {
  const { colors } = useTheme();

  return (
    <View role="list" style={styles.bullets}>
      {items.map((item) => (
        <View key={item} role="listitem" style={styles.bullet}>
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          <Prose>{item}</Prose>
        </View>
      ))}
    </View>
  );
};

/** For search engines and lists, which show the marks as they are. */
const withoutMarks = (text: string): string =>
  text.replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const styles = StyleSheet.create({
  text: { flexShrink: 1, maxWidth: 680 },
  large: { fontSize: 21, lineHeight: 30 },
  code: {
    borderRadius: 5,
    paddingHorizontal: 5,
    fontFamily: 'monospace',
    fontSize: 14.5,
  },
  bullets: { gap: 10 },
  bullet: { flexDirection: 'row', gap: 12 },
  dot: { width: 8, height: 8, marginTop: 9, borderRadius: 3 },
});

export { Bullets, Prose, withoutMarks };
