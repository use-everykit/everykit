import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Button, Icon, Overlay, Pressable, Text, useFirstFocus, useTheme } from '@everykit/ui';

interface QualityProps {
  readonly name: string;
  readonly isChosen: boolean;
  readonly onPress: () => void;
}

const Quality: FC<QualityProps> = ({ name, isChosen, onPress }) => {
  const node = useRef<HostInstance>(null);
  useFirstFocus(node, isChosen);

  return (
    <Pressable ref={node} role="radio" aria-checked={isChosen} onPress={onPress} style={styles.row}>
      <Text weight={isChosen ? 'semibold' : 'regular'}>{name}</Text>
      {isChosen && <Icon name="check" />}
    </Pressable>
  );
};

const UseFirstFocusExample: FC = () => {
  const { colors } = useTheme();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [quality, setQuality] = useState<string>('1080p');
  const choose = (name: string): void => {
    setQuality(name);
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="secondary" icon="tv" onPress={() => setIsOpen(true)}>
        {`Picture: ${quality}`}
      </Button>
      <Overlay open={isOpen} onClose={() => setIsOpen(false)} label="Picture quality">
        <View role="radiogroup" style={[styles.list, { backgroundColor: colors.canvas }]}>
          {['720p', '1080p', '4K'].map((name) => (
            <Quality
              key={name}
              name={name}
              isChosen={name === quality}
              onPress={() => choose(name)}
            />
          ))}
        </View>
      </Overlay>
    </>
  );
};

const styles = StyleSheet.create({
  list: { width: 280, padding: 14, borderRadius: 24 },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderRadius: 10,
  },
});

export { UseFirstFocusExample };
