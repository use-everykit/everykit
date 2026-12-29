import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  Group,
  ListItem,
  Notice,
  Slider,
  Stats,
  Switch,
  Tag,
  Text,
  useTheme,
} from '@everykit/ui';

/** A small shop that shows the colors of the theme. */
const ThemeSample: FC = () => {
  const { colors, corners } = useTheme();
  const [isOn, setIsOn] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(40);

  return (
    <View
      style={[
        styles.sample,
        { backgroundColor: colors.canvas, borderColor: colors.line, borderRadius: corners.outer },
      ]}
    >
      <View style={styles.title}>
        <Text variant="heading">Bakery</Text>
        <Tag tone="good">Open</Tag>
      </View>
      <Stats
        items={[
          { value: '18', label: 'Orders' },
          { value: '€412', label: 'Today' },
        ]}
      />
      <Group>
        <ListItem icon="bell" title="New order" detail="Two rye loaves, pickup at five" />
        <Card>
          <Switch value={isOn} onChange={setIsOn}>
            Ring for each order
          </Switch>
        </Card>
      </Group>
      <Slider label="Volume" value={volume} onChange={setVolume} />
      <Group>
        <Notice tone="note">The oven is free from three.</Notice>
        <Notice tone="warn">Flour runs out tomorrow.</Notice>
        <Notice tone="bad">The card reader is offline.</Notice>
      </Group>
      <Group direction="row" equal>
        <Button variant="secondary">Later</Button>
        <Button variant="accent">Call</Button>
        <Button>Accept</Button>
      </Group>
      <Button variant="danger">Close for today</Button>
    </View>
  );
};

const styles = StyleSheet.create({
  sample: { gap: 20, borderWidth: 1.5, padding: 20 },
  title: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
});

export { ThemeSample };
