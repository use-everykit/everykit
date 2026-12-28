import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Choice, Group, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Button } from './Button';
import { CORNER_SCALE } from './buttonLook';

type FollowState = 'none' | 'asked' | 'following';

interface FollowButtonProps {
  readonly name: string;
  readonly value: FollowState;
  readonly onChange: (value: FollowState) => void;
  /** Following somebody private starts with a request. */
  readonly needsApproval?: boolean;
  readonly notify?: boolean;
  /** Adds a bell while following. */
  readonly onNotifyChange?: (notify: boolean) => void;
}

interface BellProps {
  readonly name: string;
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
}

const Bell: FC<BellProps> = ({ name, checked, onChange }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle(corners.outer * CORNER_SCALE.small);

  return (
    <Choice
      role="switch"
      label={labels.tellMeAbout(name)}
      checked={checked}
      onPress={() => onChange(!checked)}
      style={[styles.bell, place, { backgroundColor: colors.tint }]}
    >
      <Icon
        name="bell"
        size={19}
        color="onTint"
        variant={checked ? 'solid' : 'line'}
        crossedOut={!checked}
      />
    </Choice>
  );
};

const FollowButton: FC<FollowButtonProps> = ({
  name,
  value,
  onChange,
  needsApproval = false,
  notify = false,
  onNotifyChange,
}) => {
  const labels = useLabels();

  if (value === 'none') {
    return (
      <Button
        size="small"
        aria-label={labels.followName(name)}
        onPress={() => onChange(needsApproval ? 'asked' : 'following')}
        style={styles.button}
      >
        {labels.follow}
      </Button>
    );
  }

  if (value === 'asked') {
    return (
      <Button
        size="small"
        variant="outline"
        icon="clock"
        aria-label={labels.takeBackRequest(name)}
        onPress={() => onChange('none')}
        style={styles.button}
      >
        {labels.asked}
      </Button>
    );
  }

  return (
    <Group direction="row">
      <Button
        size="small"
        variant="secondary"
        icon="check"
        aria-label={labels.stopFollowing(name)}
        onPress={() => onChange('none')}
        style={styles.button}
      >
        {labels.following}
      </Button>
      {onNotifyChange !== undefined && (
        <Bell name={name} checked={notify} onChange={onNotifyChange} />
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  button: { minHeight: 44 },
  bell: { minWidth: 46, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});

export { FollowButton, type FollowButtonProps, type FollowState };
