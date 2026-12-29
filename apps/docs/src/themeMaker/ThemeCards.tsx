import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, themes, type Colors, type ThemeName } from '@everykit/ui';

import { THEME_CHOICES } from '@/theme';

interface HalfProps {
  readonly colors: Colors;
  readonly mode: string;
}

interface ThemeCardProps {
  readonly name: ThemeName;
}

const DOTS = ['primary', 'accent', 'tint', 'line'] as const;

const Half: FC<HalfProps> = ({ colors, mode }) => (
  <View style={[styles.half, { backgroundColor: colors.canvas }]}>
    <View style={[styles.row, { backgroundColor: colors.surface }]}>
      {DOTS.map((dot) => (
        <View key={dot} style={[styles.dot, { backgroundColor: colors[dot] }]} />
      ))}
    </View>
    <View style={[styles.button, { backgroundColor: colors.primary }]}>
      <Text variant="small" weight="semibold" style={{ color: colors.onPrimary }}>
        {mode}
      </Text>
    </View>
  </View>
);

/** Drawn without a provider each, as there are many and nothing in them can be pressed. */
const ThemeCard: FC<ThemeCardProps> = ({ name }) => {
  const { light, dark } = themes[name];

  return (
    <li>
      <View style={styles.card}>
        <View style={[styles.halves, { borderColor: light.line }]}>
          <Half colors={light} mode="Light" />
          <Half colors={dark} mode="Dark" />
        </View>
        <Text variant="label" weight="semibold">
          {name}
        </Text>
      </View>
    </li>
  );
};

/** Every finished theme in light and dark. */
const ThemeCards: FC = () => (
  <ul className="theme-cards">
    {THEME_CHOICES.map(({ value }) => (
      <ThemeCard key={value} name={value} />
    ))}
  </ul>
);

const styles = StyleSheet.create({
  card: { gap: 6 },
  halves: { flexDirection: 'row', borderWidth: 1.5, borderRadius: 17, overflow: 'hidden' },
  half: { flex: 1, gap: 8, padding: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', borderRadius: 10, padding: 6 },
  dot: { width: 11, height: 11, borderRadius: 5.5 },
  button: { alignItems: 'center', borderRadius: 10, paddingVertical: 6 },
});

export { ThemeCards };
