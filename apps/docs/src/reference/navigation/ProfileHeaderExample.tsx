import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ProfileHeader, Text, useTheme } from '@everykit/ui';

const ProfileHeaderExample: FC = () => {
  const { colors } = useTheme();
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [list, setList] = useState<string>('walks');

  return (
    <View style={styles.page}>
      <ProfileHeader
        name="Ilse Marten"
        about="Walks before breakfast, mostly along the coast."
        cover={<View style={[styles.cover, { backgroundColor: colors.accent }]} />}
        actions={
          <Button
            variant={isFollowing ? 'secondary' : 'primary'}
            onPress={() => setIsFollowing(!isFollowing)}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        }
        counts={[
          { value: '86', label: 'Walks', onPress: () => setList('walks') },
          {
            value: isFollowing ? '413' : '412',
            label: 'Followers',
            onPress: () => setList('followers'),
          },
          { value: '58', label: 'Following', onPress: () => setList('people she follows') },
        ]}
      />
      <Text color="muted">{`The list of ${list} goes here.`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
  cover: { flex: 1 },
});

export { ProfileHeaderExample };
