import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Group, ListItem, Text } from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const ROWS = `
<Group>
  <ListItem icon="user" title="Account" onPress={openAccount} />
  <ListItem icon="bell" title="Notifications" onPress={openNotifications} />
  <ListItem icon="lock" title="Privacy" onPress={openPrivacy} />
</Group>
`;

const NESTED = `
<Group>
  <Card>
    <Text variant="heading">Table for four</Text>
    <Text color="muted">Friday at 19:30, by the window</Text>
  </Card>
  <Group direction="row" equal>
    <Button variant="secondary">Change</Button>
    <Button>Confirm</Button>
  </Group>
</Group>
`;

const OWN = `
const Price: FC<PriceProps> = ({ children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.price, place, { backgroundColor: colors.surface }]}>
      <Text>{children}</Text>
    </View>
  );
};
`;

const GroupsScreen: FC = () => (
  <Guide path="/guides/groups">
    <Section title="Join rows">
      <Prose>
        [Group](/base/group) puts parts close together. The corners stay round on the outside and
        turn nearly square where two parts meet.
      </Prose>
      <View style={styles.sample}>
        <Group>
          <ListItem icon="user" title="Account" onPress={() => undefined} />
          <ListItem icon="bell" title="Notifications" onPress={() => undefined} />
          <ListItem icon="lock" title="Privacy" onPress={() => undefined} />
        </Group>
      </View>
      <Code title="Settings.tsx">{ROWS}</Code>
    </Section>
    <Section title="Groups in groups">
      <Prose>
        A row of buttons under a card is a group inside a group. Only the four corners of the whole
        block are round.
      </Prose>
      <View style={styles.sample}>
        <Group>
          <Card>
            <Text variant="heading">Table for four</Text>
            <Text color="muted">Friday at 19:30, by the window</Text>
          </Card>
          <Group direction="row" equal>
            <Button variant="secondary">Change</Button>
            <Button>Confirm</Button>
          </Group>
        </Group>
      </View>
      <Code title="Booking.tsx">{NESTED}</Code>
    </Section>
    <Section title="Your own parts">
      <Prose>
        A component of your own gets its corners from [usePlaceStyle](/hooks/use-place-style).
        Outside of a group all four are round.
      </Prose>
      <Code title="Price.tsx">{OWN}</Code>
      <Bullets
        items={[
          'Give the part a background, or the corners do not show.',
          'Leave `borderRadius` out of your own style, as it would win over the one from the group.',
        ]}
      />
    </Section>
  </Guide>
);

const styles = StyleSheet.create({
  sample: { maxWidth: 480 },
});

export { GroupsScreen as default };
