import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group, Pressable, Text, usePlaceStyle, useTheme } from '@everykit/ui';

interface DayTileProps {
  readonly day: string;
  readonly isChosen: boolean;
  readonly onPress: () => void;
}

const DayTile: FC<DayTileProps> = ({ day, isChosen, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="checkbox"
      aria-checked={isChosen}
      onPress={onPress}
      style={[styles.tile, place, { backgroundColor: isChosen ? colors.primary : colors.surface }]}
    >
      <Text color={isChosen ? 'onPrimary' : 'ink'}>{day}</Text>
    </Pressable>
  );
};

const UsePlaceStyleExample: FC = () => {
  const [chosen, setChosen] = useState<readonly string[]>(['Tue']);
  const toggle = (day: string): void =>
    setChosen(chosen.includes(day) ? chosen.filter((one) => one !== day) : [...chosen, day]);

  return (
    <Group direction="row" equal>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
        <DayTile key={day} day={day} isChosen={chosen.includes(day)} onPress={() => toggle(day)} />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  tile: { minHeight: 56, alignItems: 'center', justifyContent: 'center' },
});

export { UsePlaceStyleExample };
