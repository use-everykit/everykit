import { type FC } from 'react';
import { type ImageSourcePropType } from 'react-native';

import { Button } from '../actions';
import { Group, Notice } from '../base';
import { Avatar, ListItem } from '../content';
import { type IconName } from '../icons';
import { useLabels } from '../theme';

interface SessionEndedProps {
  readonly name: string;
  readonly photo?: ImageSourcePropType;
  /** Why they are signed out. */
  readonly detail: string;
  /** What is still there from before, such as text that was not sent. */
  readonly kept?: string;
  /** How they sign in again, such as `fingerprint`. */
  readonly icon?: IconName;
  readonly onSignIn: () => void;
  readonly onSwitch: () => void;
}

const SessionEnded: FC<SessionEndedProps> = ({
  name,
  photo,
  detail,
  kept,
  icon,
  onSignIn,
  onSwitch,
}) => {
  const labels = useLabels();

  return (
    <Group>
      <ListItem
        title={name}
        detail={detail}
        weight="semibold"
        leading={<Avatar name={name} source={photo} variant="primary" />}
      />
      {kept !== undefined && (
        <Notice tone="good" icon="shield-check">
          {kept}
        </Notice>
      )}
      <Button {...(icon !== undefined && { icon })} onPress={onSignIn}>
        {labels.carryOnAs(name)}
      </Button>
      <Button variant="secondary" onPress={onSwitch}>
        {labels.someoneElse}
      </Button>
    </Group>
  );
};

export { SessionEnded, type SessionEndedProps };
