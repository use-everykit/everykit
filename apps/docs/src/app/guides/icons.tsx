import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  drawings,
  Icon,
  Pressable,
  Segments,
  Text,
  TextField,
  useTheme,
  useToast,
  type IconName,
  type IconVariant,
} from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const USE = `
<Icon name="cart" />
<Icon name="heart" variant="solid" color="bad" />
<Icon name="user" variant="tint" mark="plus" label="Invite" />
<Icon name="mic" crossedOut label="Muted" />
`;

const isIconName = (name: string): name is IconName => name in drawings;

const NAMES: readonly IconName[] = Object.keys(drawings).filter(isIconName);

const VARIANTS: readonly { readonly value: IconVariant; readonly label: string }[] = [
  { value: 'line', label: 'Line' },
  { value: 'tint', label: 'Tint' },
  { value: 'solid', label: 'Solid' },
];

const IconSearch: FC = () => {
  const { colors } = useTheme();
  const showToast = useToast();
  const [query, setQuery] = useState<string>('');
  const [variant, setVariant] = useState<IconVariant>('line');
  const typed = query.trim().toLowerCase().replace(/\s+/g, '-');
  const found = NAMES.filter((name) => name.includes(typed));

  const copy = async (name: IconName): Promise<void> => {
    await navigator.clipboard.writeText(`<Icon name="${name}" />`);
    showToast(`Copied ${name}`);
  };

  return (
    <View style={styles.search}>
      <TextField
        label="Search icons"
        icon="search"
        value={query}
        onChange={setQuery}
        autoCapitalize="none"
        hint={found.length === 1 ? '1 icon' : `${found.length} icons`}
      />
      <Segments label="Style" options={VARIANTS} value={variant} onChange={setVariant} />
      <View style={styles.grid}>
        {found.map((name) => (
          <Pressable
            key={name}
            role="button"
            aria-label={`Copy ${name}`}
            onPress={() => void copy(name)}
            style={[styles.cell, { backgroundColor: colors.surface }]}
          >
            <Icon name={name} variant={variant} size={28} />
            <Text variant="small" color="muted" style={styles.name}>
              {name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const IconsScreen: FC = () => (
  <Guide path="/guides/icons">
    <Section title={`All ${NAMES.length} icons`}>
      <Prose>Press an icon to copy its code.</Prose>
      <IconSearch />
    </Section>
    <Section title="Use an icon">
      <Code title="Icons.tsx">{USE}</Code>
      <Bullets
        items={[
          '`variant` is `line`, `tint` or `solid`.',
          '`mark` adds a small sign in the corner: `plus`, `minus`, `check`, `x` or `dot`.',
          '`crossedOut` draws a line through the icon, such as for a microphone that is off.',
          '`color` takes the name of a color of the theme.',
          'Screen readers skip an icon without a `label`. Leave it out when the text beside the icon says the same.',
          'Arrows and other icons with a direction turn around on pages that read from right to left.',
        ]}
      />
      <Prose>
        [Icon](/base/icon) lists all props. The type `IconName` has every name, so your editor
        completes them.
      </Prose>
    </Section>
  </Guide>
);

const styles = StyleSheet.create({
  search: { gap: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: {
    minWidth: 104,
    flex: 1,
    alignItems: 'center',
    gap: 8,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 16,
  },
  name: { textAlign: 'center' },
});

export { IconsScreen as default };
