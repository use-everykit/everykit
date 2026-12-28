import { type FC, type ReactNode } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Group, Pressable, Text, usePlaceStyle, useRoom } from '../base';
import { Avatar } from '../content';
import { useTheme } from '../theme';

interface ProfileCount {
  readonly label: string;
  /** Already formatted, such as "2,310". */
  readonly value: string;
  readonly onPress: () => void;
}

interface ProfileHeaderProps {
  readonly name: string;
  readonly about?: string;
  /** The initials show without one. */
  readonly source?: ImageSourcePropType;
  /** Fills the area behind the avatar, such as an image. */
  readonly cover: ReactNode;
  /** Usually a `Group` of buttons. */
  readonly actions?: ReactNode;
  readonly counts?: readonly ProfileCount[];
}

const MIN_COUNT: number = 84;

const Count: FC<ProfileCount> = ({ label, value, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      aria-label={`${value} ${label}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.count,
        place,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text weight="semibold" maxFontSizeMultiplier={1.5}>
        {value}
      </Text>
      <Text maxFontSizeMultiplier={1.3} style={styles.countLabel}>
        {label}
      </Text>
    </Pressable>
  );
};

const ProfileHeader: FC<ProfileHeaderProps> = ({
  name,
  about,
  source,
  cover,
  actions,
  counts = [],
}) => {
  const { colors, corners } = useTheme();
  const { room, onLayout } = useRoom();
  const isBeside = room >= counts.length * MIN_COUNT;

  return (
    <View onLayout={onLayout} style={styles.header}>
      <View style={[styles.cover, { borderRadius: corners.outer }]}>{cover}</View>
      <View style={[styles.avatar, { borderColor: colors.canvas }]}>
        <Avatar name={name} size="large" {...(source !== undefined && { source })} />
      </View>
      <View style={styles.who}>
        <Text variant="title">{name}</Text>
        {about !== undefined && <Text color="muted">{about}</Text>}
      </View>
      {actions}
      {counts.length > 0 && (
        <Group direction={isBeside ? 'row' : 'column'} equal={isBeside}>
          {counts.map((count) => (
            <Count key={count.label} {...count} />
          ))}
        </Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: { gap: 12 },
  cover: { height: 132, overflow: 'hidden' },
  avatar: {
    alignSelf: 'flex-start',
    marginTop: -52,
    marginStart: 16,
    borderWidth: 5,
    borderRadius: 41,
  },
  who: { gap: 3 },
  count: { minHeight: 62, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  countLabel: { fontSize: 14, lineHeight: 19 },
  pressed: { opacity: 0.75 },
});

export { ProfileHeader, type ProfileCount, type ProfileHeaderProps };
