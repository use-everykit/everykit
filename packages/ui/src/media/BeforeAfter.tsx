import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeftToRight, numberFormatter, Text } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { PictureBox } from './PictureBox';
import { useSlider } from './useSlider';

interface BeforeAfterProps {
  /** Both pictures fill the box they are in, which is 4 to 3, or wider in a wide window. */
  readonly before: ReactNode;
  readonly after: ReactNode;
}

interface TagProps {
  readonly children: string;
}

/** Keeps a strip of both pictures in sight. */
const EDGE: number = 0.05;

const Tag: FC<TagProps> = ({ children }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.tag, { backgroundColor: colors.canvas }]}>
      <Text variant="label">{children}</Text>
    </View>
  );
};

/** Before is on the left in every language, as the pictures are not mirrored either. */
const BeforeAfter: FC<BeforeAfterProps> = ({ before, after }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const [split, setSplit] = useState<number>(0.5);

  const { ref, sliderProps, ring } = useSlider({
    label: labels.compare,
    text: numberFormatter(locale, { style: 'percent' }).format(split),
    value: split * 100,
    max: 100,
    step: 5,
    isLeftToRight: true,
    onSlide: (next) => setSplit(Math.min(1 - EDGE, Math.max(EDGE, next / 100))),
  });

  return (
    <LeftToRight>
      <View
        ref={ref}
        {...sliderProps}
        style={[styles.pictures, { borderRadius: corners.outer }, ring]}
      >
        <PictureBox ratio={4 / 3} />
        <View style={styles.after}>{after}</View>
        <View style={[styles.before, { width: `${split * 100}%` }]}>
          <View style={[styles.whole, { width: `${100 / split}%` }]}>{before}</View>
        </View>
        <View style={styles.tags}>
          <Tag>{labels.before}</Tag>
          <Tag>{labels.after}</Tag>
        </View>
        <View style={[styles.line, { left: `${split * 100}%`, backgroundColor: colors.canvas }]}>
          <View
            style={[styles.handle, { backgroundColor: colors.primary, borderColor: colors.canvas }]}
          />
        </View>
      </View>
    </LeftToRight>
  );
};

const styles = StyleSheet.create({
  pictures: { overflow: 'hidden', userSelect: 'none' },
  after: StyleSheet.absoluteFill,
  before: { position: 'absolute', top: 0, bottom: 0, left: 0, overflow: 'hidden' },
  whole: { height: '100%' },
  tags: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 12,
  },
  tag: { borderRadius: 9, paddingHorizontal: 11, paddingVertical: 4 },
  line: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 6,
    marginLeft: -3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handle: { width: 34, height: 62, borderWidth: 5, borderRadius: 15 },
});

export { BeforeAfter, type BeforeAfterProps };
