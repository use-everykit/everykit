import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar, Switch } from '@everykit/ui';

const AvatarExample: FC = () => {
  const [isAway, setIsAway] = useState<boolean>(false);

  return (
    <View style={styles.all}>
      <View style={styles.row}>
        <Avatar name="Yusuf Demir" size="small" />
        <Avatar name="Clara Jensen" variant="accent" />
        <Avatar
          name="Mateus Rocha"
          size="large"
          variant="primary"
          status={isAway ? 'away' : 'online'}
        />
      </View>
      <Switch value={isAway} onChange={setIsAway}>
        Show Mateus as away
      </Switch>
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
});

export { AvatarExample };
