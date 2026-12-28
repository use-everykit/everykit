import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group, PanelRow, Text } from '../base';
import { type IconName } from '../icons';
import { useLabels } from '../theme';
import { type MessageAction } from './action';
import { MessagePage } from './MessagePage';
import { Sign } from './Sign';

interface PermissionBlockedProps {
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
  /** What to press in the settings of the phone, in order. */
  readonly steps: readonly string[];
  readonly onOpenSettings: () => void;
  /** A way to go on without the permission. */
  readonly secondAction?: MessageAction;
}

const PermissionBlocked: FC<PermissionBlockedProps> = ({
  icon,
  title,
  text,
  steps,
  onOpenSettings,
  secondAction,
}) => {
  const labels = useLabels();

  return (
    <MessagePage
      top={<Sign icon={icon} tone="warn" crossedOut />}
      title={title}
      text={text}
      action={{ label: labels.openSettings, onPress: onOpenSettings }}
      secondAction={secondAction}
    >
      <Group role="list">
        {steps.map((step, index) => (
          <PanelRow key={step} accessible role="listitem">
            <Text variant="heading" role="presentation" style={styles.number}>
              {index + 1}
            </Text>
            <Text style={styles.step}>{step}</Text>
          </PanelRow>
        ))}
      </Group>
    </MessagePage>
  );
};

const styles = StyleSheet.create({
  number: { minWidth: 16 },
  step: { flex: 1 },
});

export { PermissionBlocked, type PermissionBlockedProps };
