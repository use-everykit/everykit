import { type FC } from 'react';
import {
  Linking,
  Platform,
  StyleSheet,
  Text as NativeText,
  type GestureResponderEvent,
  type TextProps as NativeTextProps,
} from 'react-native';

import { focusMark, fontStyle, isAppleTv } from '../base';
import { useTheme } from '../theme';
import { RemoteLink } from './RemoteLink';

interface LinkProps extends Omit<NativeTextProps, 'onPress' | 'role'> {
  readonly children: string;
  readonly href: string;
  /** In place of opening the address, such as going to a screen of the app. */
  readonly onPress?: () => void;
}

/** A link inside a `Text`, whose size and color it takes over. */
const Link: FC<LinkProps> = ({ children, href, onPress, style, ...textProps }) => {
  const { fonts } = useTheme();
  const isBrowser = Platform.OS === 'web';

  const press = (event: GestureResponderEvent): void => {
    if (onPress !== undefined) {
      event.preventDefault();
      onPress();
    } else if (!isBrowser) {
      void Linking.openURL(href);
    }
  };

  const look = [styles.link, fontStyle(fonts, 'semibold'), style];

  if (isAppleTv) {
    return (
      <RemoteLink {...textProps} onPress={press} style={look}>
        {children}
      </RemoteLink>
    );
  }

  return (
    <NativeText
      {...focusMark}
      {...textProps}
      {...(isBrowser && { href })}
      role="link"
      onPress={press}
      style={look}
    >
      {children}
    </NativeText>
  );
};

const styles = StyleSheet.create({
  link: { textDecorationLine: 'underline' },
});

export { Link, type LinkProps };
