import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text } from '../base';
import { Card, IconTile } from '../content';
import { type IconName } from '../icons';
import { useLabels } from '../theme';

interface PermissionPromptProps {
  readonly icon: IconName;
  readonly title: string;
  /** What the permission is used for. */
  readonly text: string;
  /** Ask the system only after yes, as it does not let an app ask again. */
  readonly onAnswer: (isAllowed: boolean) => void;
}

const PermissionPrompt: FC<PermissionPromptProps> = ({ icon, title, text, onAnswer }) => {
  const labels = useLabels();

  return (
    <Group>
      <Card>
        <View style={styles.icon}>
          <IconTile icon={icon} />
        </View>
        <Text variant="heading">{title}</Text>
        <Text>{text}</Text>
      </Card>
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => onAnswer(false)}>
          {labels.notNow}
        </Button>
        <Button onPress={() => onAnswer(true)}>{labels.allow}</Button>
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  icon: { alignSelf: 'flex-start' },
});

export { PermissionPrompt, type PermissionPromptProps };
