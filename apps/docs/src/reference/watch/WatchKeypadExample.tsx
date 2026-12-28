import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchKeypad, WatchMessage } from '@everykit/ui';

const CODE: string = '4071';

const WatchKeypadExample: FC = () => {
  const [code, setCode] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isWrong = code.length === CODE.length && code !== CODE;

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchKeypad
          label="Try 4071"
          value={code}
          onChange={setCode}
          onComplete={(entered) => setIsOpen(entered === CODE)}
          error={isWrong ? 'Wrong code' : undefined}
        />
        <WatchMessage
          open={isOpen}
          variant="done"
          icon="unlock"
          title="Garage open"
          onClose={() => {
            setIsOpen(false);
            setCode('');
          }}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchKeypadExample };
