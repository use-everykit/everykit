import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, ListItem, Pager } from '@everykit/ui';

const BIRDS: readonly string[] = [
  'Blackbird',
  'Blue tit',
  'Chaffinch',
  'Goldfinch',
  'Great tit',
  'House sparrow',
  'Magpie',
  'Robin',
  'Wren',
];

const PAGE_SIZE: number = 3;

const PagerExample: FC = () => {
  const [page, setPage] = useState<number>(1);
  const start = (page - 1) * PAGE_SIZE;

  return (
    <View style={styles.page}>
      <Group>
        {BIRDS.slice(start, start + PAGE_SIZE).map((bird) => (
          <ListItem key={bird} title={bird} />
        ))}
      </Group>
      <Pager page={page} count={Math.ceil(BIRDS.length / PAGE_SIZE)} onChange={setPage} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 14 },
});

export { PagerExample };
