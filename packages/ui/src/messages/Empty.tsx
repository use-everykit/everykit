import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Text } from '../base';
import { type IconName } from '../icons';
import { type MessageAction } from './action';
import { Sign } from './Sign';

interface EmptyProps {
  readonly icon?: IconName;
  /** A drawing of your own, in place of the icon. */
  readonly art?: ReactNode;
  readonly title: string;
  readonly text?: string;
  readonly action?: MessageAction;
}

const Empty: FC<EmptyProps> = ({ icon, art, title, text, action }) => {
  return (
    <View style={styles.empty}>
      {art ?? (icon !== undefined && <Sign icon={icon} tone="neutral" centered />)}
      <View style={styles.words}>
        <Text variant="heading" style={styles.centered}>
          {title}
        </Text>
        {text !== undefined && <Text style={styles.centered}>{text}</Text>}
      </View>
      {action !== undefined && (
        <Button {...(action.icon !== undefined && { icon: action.icon })} onPress={action.onPress}>
          {action.label}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: 14, paddingHorizontal: 24, paddingVertical: 32 },
  words: { maxWidth: 320, gap: 4 },
  centered: { textAlign: 'center' },
});

export { Empty, type EmptyProps };
