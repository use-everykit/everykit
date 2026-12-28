import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Tag, Text, usePlaceStyle, useTheme } from '@everykit/ui';

import { PROP_TEXTS, type ApiProp } from '@/catalog';

import { Prose } from './Prose';

interface PropListProps {
  readonly props: readonly ApiProp[];
  /** Descriptions by the name of the prop, for those without a comment in the library. */
  readonly texts: Readonly<Record<string, string>>;
}

const PropRow: FC<ApiProp> = ({ name, type, isOptional, description, initial }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View role="listitem" style={[styles.row, place, { backgroundColor: colors.surface }]}>
      <View style={styles.name}>
        <Text weight="semibold" style={styles.code}>
          {name}
        </Text>
        {!isOptional && <Tag>Required</Tag>}
      </View>
      <Text color="muted" style={[styles.code, styles.type]}>
        {type}
      </Text>
      {description !== '' && <Prose>{description}</Prose>}
      {initial !== undefined && <Prose color="muted">{`Default: \`${initial}\``}</Prose>}
    </View>
  );
};

const PropList: FC<PropListProps> = ({ props, texts }) => (
  <Group role="list">
    {props.map((prop) => (
      <PropRow
        key={prop.name}
        {...prop}
        description={prop.description || (texts[prop.name] ?? PROP_TEXTS[prop.name] ?? '')}
      />
    ))}
  </Group>
);

const styles = StyleSheet.create({
  row: { gap: 6, paddingHorizontal: 18, paddingVertical: 14 },
  name: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  code: { fontFamily: 'monospace', fontSize: 15.5, lineHeight: 23 },
  type: { fontSize: 14 },
});

export { PropList };
