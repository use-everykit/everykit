import { useState, type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { Choice, Group, LeftToRight, radioKeys, RING_INSIDE, Text, usePlaceStyle } from '../base';
import { Card } from '../content';
import { useTheme } from '../theme';
import { PictureBox } from './PictureBox';

interface PhotoTag {
  readonly id: string;
  /** From 0 at the left to 1 at the right. */
  readonly x: number;
  /** From 0 at the top to 1 at the bottom. */
  readonly y: number;
  readonly title: string;
  readonly detail?: string;
}

interface TaggedPhotoProps {
  /** Read aloud before the tags. */
  readonly label: string;
  /** Fills the box it is in, which is 4 to 3. */
  readonly picture: ReactNode;
  readonly tags: readonly PhotoTag[];
  /** The id of the tag that is open. */
  readonly value: string;
  readonly onChange: (id: string) => void;
}

interface TagProps {
  readonly number: number;
  readonly title: string;
  readonly isOpen: boolean;
  readonly isTabStop: boolean;
  readonly onPress: () => void;
  readonly style: ViewStyle;
}

const TOUCH_AREA: number = 48;

const Tag: FC<TagProps> = ({ number, title, isOpen, isTabStop, onPress, style }) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [back, front] = isOpen ? [colors.ink, colors.canvas] : [colors.canvas, colors.ink];

  return (
    <Choice
      role="radio"
      label={title}
      checked={isOpen}
      isTabStop={isTabStop}
      onPress={onPress}
      onFocus={() => setIsFocused(Platform.OS !== 'web')}
      onBlur={() => setIsFocused(false)}
      style={[styles.tag, style, isFocused && { backgroundColor: colors.canvas }]}
    >
      <View style={[styles.dot, { backgroundColor: back, borderColor: front }]}>
        <Text variant="label" color={isOpen ? 'canvas' : 'ink'} allowFontScaling={false}>
          {number}
        </Text>
      </View>
    </Choice>
  );
};

const Picture: FC<TaggedPhotoProps> = ({ label, picture, tags, value, onChange }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const stop = tags.some(({ id }) => id === value) ? value : tags[0]?.id;

  return (
    <View style={[styles.frame, place, { backgroundColor: colors.tint }]}>
      <LeftToRight {...radioKeys} role="radiogroup" aria-label={label}>
        <PictureBox ratio={4 / 3}>
          {picture}
          {tags.map(({ id, x, y, title }, index) => {
            return (
              <Tag
                key={id}
                number={index + 1}
                title={title}
                isOpen={id === value}
                isTabStop={id === stop}
                onPress={() => onChange(id)}
                style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
              />
            );
          })}
        </PictureBox>
      </LeftToRight>
    </View>
  );
};

const TaggedPhoto: FC<TaggedPhotoProps> = (props) => {
  const open = props.tags.find(({ id }) => id === props.value);

  return (
    <Group>
      <Picture {...props} />
      {open !== undefined && (
        <Card aria-live="polite" style={styles.details}>
          <Text weight="semibold">{open.title}</Text>
          {open.detail !== undefined && (
            <Text variant="small" color="muted">
              {open.detail}
            </Text>
          )}
        </Card>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  frame: { overflow: 'hidden' },
  // The ring lies on a dark disc, as it would not be seen on a light part of the photo.
  tag: {
    borderRadius: TOUCH_AREA / 2,
    outlineOffset: RING_INSIDE,
    position: 'absolute',
    width: TOUCH_AREA,
    height: TOUCH_AREA,
    marginLeft: -TOUCH_AREA / 2,
    marginTop: -TOUCH_AREA / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 17,
  },
  details: { gap: 2, paddingHorizontal: 16, paddingVertical: 14 },
});

export { TaggedPhoto, type PhotoTag, type TaggedPhotoProps };
