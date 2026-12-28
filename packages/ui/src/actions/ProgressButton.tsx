import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter, Pressable, Text, usePlaceStyle } from '../base';
import { Icon, type IconName } from '../icons';
import { useLocale, useTheme } from '../theme';

interface ProgressButtonProps {
  readonly children: string;
  /** From 0 to 1, where the button turns green. */
  readonly progress: number;
  /** What a press does now, such as `pause`. A check replaces it at the end. */
  readonly icon: IconName;
  /** The percentage when left out. */
  readonly detail?: string;
  readonly onPress: () => void;
}

const BORDER: number = 1.5;

/** One button for a whole job: it starts, pauses and shows how far along it is. */
const ProgressButton: FC<ProgressButtonProps> = ({ children, progress, icon, detail, onPress }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();
  const isDone = progress >= 1;
  const color = isDone ? 'good' : 'onTint';
  const end = detail ?? numberFormatter(locale, { style: 'percent' }).format(progress);

  return (
    <Pressable
      role="button"
      aria-label={`${children}, ${end}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        place,
        {
          backgroundColor: isDone ? colors.goodTint : colors.surface,
          borderColor: isDone ? colors.goodTint : colors.line,
        },
        pressed && styles.pressed,
      ]}
    >
      {!isDone && (
        <View
          style={[styles.fill, { width: `${progress * 100}%`, backgroundColor: colors.tint }]}
        />
      )}
      <Icon name={isDone ? 'check' : icon} color={color} />
      <Text weight="semibold" color={color} style={styles.label}>
        {children}
      </Text>
      <Text weight="semibold" color={color}>
        {end}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    borderWidth: BORDER,
    paddingHorizontal: 20 - BORDER,
    paddingVertical: 10,
  },
  fill: { position: 'absolute', zIndex: -1, start: 0, top: 0, bottom: 0 },
  label: { flex: 1, textAlign: 'center' },
  pressed: { opacity: 0.75 },
});

export { ProgressButton, type ProgressButtonProps };
