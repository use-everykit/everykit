import { useContext, useState, type FC } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from 'react-native';

import { SentenceContext, stillOnTv } from '../base';
import { useTheme } from '../theme';

interface RemoteLinkProps extends TextProps {
  readonly onPress: (event: GestureResponderEvent) => void;
}

/** A view inside a text stands on the line, so its letters are too high by what hangs below it. */
const DESCENT: number = 0.22;

/**
 * An Apple TV gives the focus to buttons but never to a part of a text. The text would cut off a
 * ring, so the link is filled instead.
 */
const RemoteLink: FC<RemoteLinkProps> = ({ children, onPress, style, ...textProps }) => {
  const { colors } = useTheme();
  const sentence = useContext(SentenceContext);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const look: StyleProp<TextStyle> = [sentence, style];
  const { fontSize = 17 }: TextStyle = StyleSheet.flatten(look) ?? {};

  return (
    <Pressable
      {...stillOnTv}
      role="link"
      onPress={onPress}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={[
        styles.link,
        { transform: [{ translateY: fontSize * DESCENT }] },
        isFocused && { backgroundColor: colors.ink },
      ]}
    >
      <Text {...textProps} style={[look, isFocused && { color: colors.canvas }]}>
        {children}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  link: { borderRadius: 5 },
});

export { RemoteLink };
