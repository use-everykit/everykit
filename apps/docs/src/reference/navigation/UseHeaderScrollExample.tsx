import { type FC } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { ListItem, ScrollHeader, ScrollTitle, useHeaderScroll } from '@everykit/ui';

interface Song {
  readonly name: string;
  readonly length: string;
}

const SONGS: readonly Song[] = [
  { name: 'Night bus', length: '3:42' },
  { name: 'Salt', length: '2:58' },
  { name: 'Paper boats', length: '4:16' },
  { name: 'Second floor', length: '3:05' },
  { name: 'Low tide', length: '5:21' },
  { name: 'Postcard', length: '2:37' },
  { name: 'Lanterns', length: '3:49' },
  { name: 'Early train', length: '4:02' },
];

const UseHeaderScrollExample: FC = () => {
  const scroll = useHeaderScroll();

  return (
    <View style={styles.screen}>
      <ScrollHeader title="Harbor songs" scroll={scroll} />
      <FlatList
        {...scroll.listProps}
        nestedScrollEnabled
        data={SONGS}
        keyExtractor={({ name }) => name}
        ListHeaderComponent={<ScrollTitle scroll={scroll}>Harbor songs</ScrollTitle>}
        renderItem={({ item }) => <ListItem icon="music" title={item.name} detail={item.length} />}
        contentContainerStyle={styles.songs}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { height: 380 },
  songs: { gap: 6, paddingVertical: 8 },
});

export { UseHeaderScrollExample };
