import { type FC } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { useInsets } from '../base';
import { type IconName } from '../icons';
import { Button } from './Button';
import { IconButton } from './IconButton';

interface FloatingButtonProps {
  readonly children: string;
  readonly icon: IconName;
  /** Only the icon shows, for instance once the page has scrolled. The text is still read aloud. */
  readonly compact?: boolean;
  readonly onPress: () => void;
  readonly style?: StyleProp<ViewStyle>;
}

const MARGIN: number = 16;

/** Stays in the bottom corner of the view it is in, over what scrolls there. */
const FloatingButton: FC<FloatingButtonProps> = ({
  children,
  icon,
  compact = false,
  onPress,
  style,
}) => {
  const { bottom, end } = useInsets();
  const shared = {
    icon,
    onPress,
    size: 'large',
    variant: 'accent',
    style: [styles.floating, { bottom: bottom + MARGIN, end: end + MARGIN }, style],
  } as const;

  return compact ? (
    <IconButton {...shared} label={children} />
  ) : (
    <Button {...shared}>{children}</Button>
  );
};

const styles = StyleSheet.create({
  floating: { position: 'absolute', maxWidth: '90%' },
});

export { FloatingButton, type FloatingButtonProps };
