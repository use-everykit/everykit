import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, useStableHandler } from '../base';
import { ListItem } from '../content';
import { type IconName } from '../icons';
import { useLabels } from '../theme';
import { RemovableRow } from './RemovableRow';

interface Device {
  readonly id: string;
  readonly name: string;
  /** Where and when it was last used. */
  readonly detail: string;
  readonly icon: IconName;
}

interface DeviceListProps {
  /** The device the app is running on. */
  readonly current: Device;
  readonly others: readonly Device[];
  readonly onSignOut: (id: string) => void;
  readonly onSignOutOthers: () => void;
}

const DeviceList: FC<DeviceListProps> = ({ current, others, onSignOut, onSignOutOthers }) => {
  const labels = useLabels();
  const signOut = useStableHandler(onSignOut);

  return (
    <View style={styles.devices}>
      <Group>
        <ListItem title={current.name} detail={current.detail} icon={current.icon} />
        {others.map(({ id, name, detail, icon }) => (
          <RemovableRow
            key={id}
            id={id}
            icon={icon}
            title={name}
            detail={detail}
            action={labels.signOut}
            actionLabel={labels.signOutDevice(name)}
            onPress={signOut}
          />
        ))}
      </Group>
      {others.length > 0 && (
        <Button variant="outline" onPress={onSignOutOthers}>
          {labels.signOutOthers}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  devices: { gap: 12 },
});

export { DeviceList, type Device, type DeviceListProps };
