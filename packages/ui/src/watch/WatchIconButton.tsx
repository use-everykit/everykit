import { memo, type FC, type RefObject } from 'react';
import { type HostInstance } from 'react-native';

import { Icon, type IconName } from '../icons';
import { RoundButton } from './RoundButton';
import { type WatchButtonVariant } from './WatchButton';

type WatchIconButtonSize = 'medium' | 'large';

interface WatchIconButtonProps {
  readonly ref?: RefObject<HostInstance | null>;
  readonly icon: IconName;
  /** Read aloud by screen readers. */
  readonly label: string;
  readonly variant?: WatchButtonVariant;
  /** Large is for the one thing that a page is about, such as starting a run. */
  readonly size?: WatchIconButtonSize;
  /** While its work is under way. Shows a clock and takes no presses. */
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly onPress: () => void;
}

const DIAMETERS: Readonly<Record<WatchIconButtonSize, number>> = { medium: 52, large: 76 };

/** A round button. */
const WatchIconButton: FC<WatchIconButtonProps> = ({
  icon,
  size = 'medium',
  busy = false,
  ...buttonProps
}) => (
  <RoundButton {...buttonProps} busy={busy} diameter={DIAMETERS[size]}>
    {(color) => (
      <Icon name={busy ? 'clock' : icon} size={size === 'large' ? 34 : 24} color={color} />
    )}
  </RoundButton>
);

const MemoWatchIconButton = memo(WatchIconButton);

export {
  MemoWatchIconButton as WatchIconButton,
  type WatchIconButtonProps,
  type WatchIconButtonSize,
};
