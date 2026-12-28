import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group } from '../base';
import { Button, type ButtonProps } from './Button';
import { IconButton } from './IconButton';
import { Menu } from './Menu';
import { type MenuItem } from './MenuList';

interface SplitButtonProps extends Pick<
  ButtonProps,
  'busy' | 'children' | 'disabled' | 'icon' | 'size' | 'variant'
> {
  readonly onPress: () => void;
  /** Names the arrow, such as "Other ways to send". */
  readonly optionsLabel: string;
  readonly options: readonly MenuItem[];
}

/** The usual way to do something, with the others behind an arrow. */
const SplitButton: FC<SplitButtonProps> = ({
  children,
  optionsLabel,
  options,
  busy = false,
  disabled = false,
  size = 'medium',
  variant = 'primary',
  ...buttonProps
}) => {
  return (
    <Group direction="row" style={styles.group}>
      <Button
        {...buttonProps}
        size={size}
        variant={variant}
        busy={busy}
        disabled={disabled}
        style={styles.main}
      >
        {children}
      </Button>
      <Menu label={optionsLabel} items={options}>
        {(trigger) => (
          <IconButton
            {...trigger}
            icon="down"
            label={optionsLabel}
            size={size}
            variant={variant}
            disabled={disabled || busy}
            style={styles.arrow}
          />
        )}
      </Menu>
    </Group>
  );
};

const styles = StyleSheet.create({
  group: { alignSelf: 'flex-start', maxWidth: '100%' },
  main: { flexShrink: 1 },
  arrow: { flexGrow: 1 },
});

export { SplitButton, type SplitButtonProps };
