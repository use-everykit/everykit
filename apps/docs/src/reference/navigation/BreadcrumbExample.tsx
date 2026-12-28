import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Breadcrumb, ListItem } from '@everykit/ui';

const FOLDERS: readonly string[] = ['Files', 'House', 'Kitchen', 'Plans'];

const BreadcrumbExample: FC = () => {
  const [depth, setDepth] = useState<number>(3);
  const next = FOLDERS[depth];

  return (
    <View style={styles.page}>
      <Breadcrumb
        label="Folder"
        path={FOLDERS.slice(0, depth)}
        onPress={(index) => setDepth(index + 1)}
      />
      {next === undefined ? (
        <ListItem icon="file" title="Floor plan.pdf" detail="2.4 MB" />
      ) : (
        <ListItem icon="folder" title={next} onPress={() => setDepth(depth + 1)} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 14 },
});

export { BreadcrumbExample };
