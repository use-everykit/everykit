import { useState, type FC } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  drawings,
  Icon,
  Segments,
  Text,
  TextField,
  useScrollDirection,
  type IconName,
  type IconVariant,
} from '@everykit/ui';

import { Page } from '@/components';
import { homeText, iconsText, useText } from '@/i18n';

const VARIANTS: readonly IconVariant[] = ['line', 'tint', 'solid'];

const CELL_WIDTH: number = 104;
const SIDE: number = 20;

const isIconName = (name: string): name is IconName => name in drawings;

const names: readonly IconName[] = Object.keys(drawings).filter(isIconName);

const IconsScreen: FC = () => {
  const text = useText(iconsText);
  const direction = useScrollDirection();
  const { pages } = useText(homeText);
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const [query, setQuery] = useState<string>('');
  const [listWidth, setListWidth] = useState<number>(0);
  const [variant, setVariant] = useState<IconVariant>('line');
  const room = listWidth - 2 * SIDE;
  const columns = Math.max(2, Math.floor(room / (CELL_WIDTH * fontScale)));
  const found = names.filter((name) => name.includes(query.trim().toLowerCase()));

  return (
    <Page title={pages.icons} scrolls={false}>
      <View
        onLayout={({ nativeEvent }) => setListWidth(nativeEvent.layout.width)}
        style={styles.page}
      >
        {/* The number of columns depends on the width, so wait for the first layout. */}
        {listWidth > 0 && (
          <FlatList
            key={columns}
            data={found}
            numColumns={columns}
            keyExtractor={(name) => name}
            keyboardShouldPersistTaps="handled"
            role="main"
            style={direction.style}
            contentContainerStyle={[
              styles.content,
              { paddingBottom: bottom + 32 },
              direction.contentContainerStyle,
            ]}
            ListHeaderComponent={
              <View style={styles.header}>
                <TextField
                  label={text.search}
                  value={query}
                  onChange={setQuery}
                  icon="search"
                  autoCapitalize="none"
                  hint={text.count(found.length)}
                />
                <Segments
                  label={text.style}
                  options={VARIANTS.map((value) => ({ value, label: text.styles[value] }))}
                  value={variant}
                  onChange={setVariant}
                />
              </View>
            }
            ListEmptyComponent={<Text color="muted">{text.none}</Text>}
            renderItem={({ item }) => (
              <View style={[styles.cell, { width: room / columns }]}>
                <Icon name={item} variant={variant} size={28} />
                <Text variant="small" color="muted" style={styles.name}>
                  {item}
                </Text>
              </View>
            )}
          />
        )}
      </View>
    </Page>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { paddingHorizontal: SIDE, paddingTop: 12 },
  header: { gap: 16, paddingBottom: 20 },
  cell: { alignItems: 'center', gap: 6, paddingVertical: 14, paddingHorizontal: 4 },
  name: { textAlign: 'center' },
});

export { IconsScreen as default };
