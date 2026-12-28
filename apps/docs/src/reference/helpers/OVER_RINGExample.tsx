import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, IconButton, ListItem, OVER_RING, useToast } from '@everykit/ui';

const OverRingExample: FC = () => {
  const showToast = useToast();
  const [team, setTeam] = useState<readonly [string, string]>(['Marta', 'Joon']);
  const [server, receiver] = team;

  return (
    <View>
      <Group>
        <ListItem
          title={server}
          detail="Serves"
          trailing={null}
          onPress={() => showToast(`${server} has the ball`)}
        />
        <ListItem
          title={receiver}
          detail="Receives"
          trailing={null}
          onPress={() => showToast(`${receiver} waits for the ball`)}
        />
      </Group>
      <View style={styles.middle}>
        <IconButton
          icon="swap-vertical"
          label="Change sides"
          variant="primary"
          onPress={() => setTeam([receiver, server])}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  middle: {
    ...OVER_RING,
    position: 'absolute',
    top: 0,
    bottom: 0,
    end: 18,
    justifyContent: 'center',
    pointerEvents: 'box-none',
  },
});

export { OverRingExample };
