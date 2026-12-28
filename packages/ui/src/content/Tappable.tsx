import { type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Pressable } from '../base';

interface TappableProps {
  readonly role?: 'button' | 'link';
  /** Read aloud in place of the text inside. */
  readonly label?: string | undefined;
  readonly expanded?: boolean;
  readonly onPress: (() => void) | undefined;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** A plain view until there is something to do when it is pressed. */
const Tappable: FC<TappableProps> = ({
  role = 'button',
  label,
  expanded,
  onPress,
  style,
  children,
}) => {
  if (onPress === undefined) return <View style={style}>{children}</View>;

  return (
    <Pressable
      role={role}
      aria-label={label}
      aria-expanded={expanded}
      onPress={onPress}
      style={({ pressed }) => [style, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
});

export { Tappable, type TappableProps };
