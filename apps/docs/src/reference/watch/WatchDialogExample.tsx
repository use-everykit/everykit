import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchDialog, WatchFrame, WatchScreen } from '@everykit/ui';

const WatchDialogExample: FC = () => {
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [isDeleted, setIsDeleted] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Evening walk">
          <WatchButton
            variant="danger"
            icon="trash"
            disabled={isDeleted}
            onPress={() => setIsAsking(true)}
          >
            {isDeleted ? 'Deleted' : 'Delete'}
          </WatchButton>
        </WatchScreen>
        <WatchDialog
          danger
          open={isAsking}
          title="Delete this walk?"
          detail="4.2 km on Tuesday"
          action="Delete"
          onClose={() => setIsAsking(false)}
          onConfirm={() => {
            setIsDeleted(true);
            setIsAsking(false);
          }}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchDialogExample };
