import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar, Button, Group, ListItem, Placeholder } from '@everykit/ui';

const CONTACTS = [
  { name: 'Leila Farouk', detail: 'Landlord' },
  { name: 'Tom Achterberg', detail: 'Plumber' },
  { name: 'Yusuf Demir', detail: 'Neighbor' },
] as const;

const PlaceholderExample: FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
    <View style={styles.contacts}>
      {isLoading ? (
        <Placeholder rows={3} avatar />
      ) : (
        <Group>
          {CONTACTS.map(({ name, detail }) => (
            <ListItem key={name} title={name} detail={detail} leading={<Avatar name={name} />} />
          ))}
        </Group>
      )}
      <Button variant="secondary" onPress={() => setIsLoading(!isLoading)}>
        {isLoading ? 'Show the contacts' : 'Load again'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  contacts: { gap: 16 },
});

export { PlaceholderExample };
