import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Icon, Text, usePlaceStyle, useTheme, type IconName } from '@everykit/ui';

import { PageLink } from './PageLink';
import { withoutMarks } from './Prose';

interface LinkRow {
  readonly title: string;
  readonly path: string;
  readonly summary: string;
  readonly icon?: IconName;
}

interface LinkRowsProps {
  readonly rows: readonly LinkRow[];
}

const Row: FC<LinkRow> = ({ title, path, summary, icon }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <PageLink href={path} style={[styles.row, place, { backgroundColor: colors.surface }]}>
      {icon !== undefined && <Icon name={icon} variant="tint" color="primary" />}
      <View style={styles.words}>
        <Text weight="semibold">{title}</Text>
        <Text color="muted" style={styles.summary}>
          {withoutMarks(summary)}
        </Text>
      </View>
    </PageLink>
  );
};

const LinkRows: FC<LinkRowsProps> = ({ rows }) => (
  <Group>
    {rows.map((row) => (
      <Row key={row.path} {...row} />
    ))}
  </Group>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  words: { flex: 1, gap: 2 },
  summary: { fontSize: 16, lineHeight: 23 },
});

export { LinkRows, type LinkRow };
