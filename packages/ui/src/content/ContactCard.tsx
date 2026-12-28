import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, type IconAction } from '../actions';
import { Group, Text, useRoomForWords } from '../base';
import { Avatar } from './Avatar';
import { type Person } from './AvatarGroup';
import { Card } from './Card';

interface ContactCardProps {
  readonly person: Person;
  /** What they do, or how you know them. */
  readonly detail: string;
  readonly actions: readonly IconAction[];
  /** List items with numbers and addresses. */
  readonly children?: ReactNode;
}

const ContactCard: FC<ContactCardProps> = ({ person, detail, actions, children }) => {
  const words = useRoomForWords(110);
  return (
    <Group>
      <Card style={styles.face}>
        <Avatar {...person} size="large" />
        <View style={[styles.name, words]}>
          <Text variant="title">{person.name}</Text>
          <Text>{detail}</Text>
        </View>
      </Card>
      <Group direction="row" equal>
        {actions.map((action) => (
          <IconButton key={action.label} {...action} />
        ))}
      </Group>
      {children}
    </Group>
  );
};

const styles = StyleSheet.create({
  face: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  name: { gap: 3 },
});

export { ContactCard, type ContactCardProps };
