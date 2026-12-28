import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, Text, Toolbar } from '@everykit/ui';

const ToolbarExample: FC = () => {
  const [last, setLast] = useState<string>('Nothing changed yet');

  return (
    <View style={styles.page}>
      <Card>
        <Text variant="heading">Harbor at dawn</Text>
        <Text color="muted">{last}</Text>
      </Card>
      <Toolbar
        label="Edit the photo"
        items={[
          { icon: 'crop', label: 'Crop', onPress: () => setLast('Cropped') },
          { icon: 'turn-right', label: 'Turn', onPress: () => setLast('Turned to the right') },
          { icon: 'sun', label: 'Brightness', onPress: () => setLast('Brighter') },
          { icon: 'wand', label: 'Improve', onPress: () => setLast('Improved') },
          { icon: 'text-size', label: 'Add text', onPress: () => setLast('Text added') },
          { icon: 'copy', label: 'Copy', onPress: () => setLast('Copied') },
        ]}
        overflow={[
          { icon: 'trash', label: 'Delete', danger: true, onPress: () => setLast('Deleted') },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { ToolbarExample };
