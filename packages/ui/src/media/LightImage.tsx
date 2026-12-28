import { useState, type FC } from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  View,
  type ImageURISource,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Pressable, Text, usePlaceStyle } from '../base';
import { formatFileSize } from '../fields';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';

interface LightImageProps {
  readonly source: ImageURISource;
  /** What the photo shows. Stands in for it until it is there. */
  readonly label: string;
  /** The size of the file. */
  readonly bytes?: number;
  /** Loads the photo only after a press, for slow or costly connections. */
  readonly waits: boolean;
  readonly style?: StyleProp<ViewStyle>;
}

type Progress = 'loading' | 'loaded' | 'failed';

/** With larger text, three of them would not fit in a row on a small phone. */
const LARGEST_TEXT: number = 1.3;

/** A photo that does not use any data until somebody wants to see it. */
const LightImage: FC<LightImageProps> = ({ source, label, bytes, waits, style }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const [isAsked, setIsAsked] = useState<boolean>(false);
  const [progress, setProgress] = useState<Progress>('loading');

  const isWaiting = waits && !isAsked;
  const hasFailed = !isWaiting && progress === 'failed';
  const box = [styles.box, place, { backgroundColor: colors.surface }, style];
  const size = bytes === undefined ? undefined : formatFileSize(bytes, locale, labels.fileSizes);
  const detail = isWaiting ? size : hasFailed ? labels.loadAgain : labels.loading;

  const isShown = !isWaiting && !hasFailed;

  const cover = progress !== 'loaded' && (
    <View style={styles.cover}>
      <Icon name={hasFailed ? 'warn' : 'image'} color="muted" />
      <Text variant="small" maxFontSizeMultiplier={LARGEST_TEXT} style={styles.text}>
        {label}
      </Text>
      {detail !== undefined && (
        <Text
          variant="small"
          color="muted"
          maxFontSizeMultiplier={LARGEST_TEXT}
          style={styles.text}
        >
          {detail}
        </Text>
      )}
    </View>
  );

  const image = isShown && (
    <Image
      source={source}
      alt={label}
      onLoad={() => setProgress('loaded')}
      onError={() => setProgress('failed')}
      style={StyleSheet.absoluteFill}
    />
  );

  // The remote of a TV stays on it while it loads, and would jump away from a plain view.
  if (!isShown || (Platform.isTV && isAsked)) {
    return (
      <Pressable
        role="button"
        aria-disabled={isShown}
        onPress={() => {
          if (isShown) return;
          setIsAsked(true);
          setProgress('loading');
        }}
        style={({ pressed }) => [box, pressed && styles.pressed]}
      >
        {cover}
        {image}
      </Pressable>
    );
  }

  return (
    <View style={box}>
      {cover}
      {image}
    </View>
  );
};

const styles = StyleSheet.create({
  box: { minHeight: 116, overflow: 'hidden' },
  cover: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 2, padding: 10 },
  text: { textAlign: 'center' },
  pressed: { opacity: 0.75 },
});

export { LightImage, type LightImageProps };
