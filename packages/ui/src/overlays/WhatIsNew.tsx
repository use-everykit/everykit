import { type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import {
  Group,
  Overlay,
  ScrollView,
  sheetPlacement,
  Text,
  useInsets,
  usePlaceStyle,
  useWindowSize,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface NewsLine {
  readonly icon: IconName;
  readonly text: string;
}

interface WhatIsNewProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly version: string;
  readonly title: string;
  readonly message: string;
  readonly changes?: readonly NewsLine[];
  /** Leads to the news, such as "See my season". */
  readonly action: string;
  readonly onAction: () => void;
}

const PADDING: number = 2;

const News: FC<Pick<WhatIsNewProps, 'message' | 'onClose' | 'title' | 'version'>> = ({
  version,
  title,
  message,
  onClose,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View style={[styles.news, place, { backgroundColor: colors.accent }]}>
      <View style={styles.top}>
        <Text weight="semibold" color="onAccent" maxFontSizeMultiplier={1.2} style={styles.version}>
          {version}
        </Text>
        <IconButton
          icon="x"
          label={labels.close}
          size="small"
          variant="accent"
          onPress={onClose}
          style={[styles.close, { outlineColor: colors.onAccent }]}
        />
      </View>
      <Text variant="title" color="onAccent">
        {title}
      </Text>
      <Text color="onAccent">{message}</Text>
    </View>
  );
};

const ChangeRow: FC<NewsLine> = ({ icon, text }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.change, place, { backgroundColor: colors.surface }]}>
      <Icon name={icon} variant="tint" />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

/** Shown once after an update. */
const WhatIsNew: FC<WhatIsNewProps> = ({
  open,
  onClose,
  changes = [],
  action,
  onAction,
  ...news
}) => {
  const { colors, corners } = useTheme();
  const { width, height } = useWindowSize();
  const { top, bottom } = useInsets();

  return (
    <Overlay open={open} onClose={onClose} label={news.title}>
      <View
        style={[
          styles.panel,
          {
            width: Math.min(400, width - 40),
            maxHeight: height - top - bottom - sheetPlacement(width, height).gap,
            borderRadius: corners.outer + PADDING,
            backgroundColor: colors.canvas,
          },
        ]}
      >
        <Group style={styles.parts}>
          <ScrollView style={styles.scroll}>
            <Group>
              <News {...news} onClose={onClose} />
              {changes.map((change) => (
                <ChangeRow key={change.text} {...change} />
              ))}
            </Group>
          </ScrollView>
          <Button
            hasTVPreferredFocus={Platform.isTV}
            onPress={() => {
              onClose();
              onAction();
            }}
          >
            {action}
          </Button>
        </Group>
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  panel: { flexShrink: 1, padding: PADDING },
  parts: { flexShrink: 1 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  news: { gap: 8, paddingHorizontal: 18, paddingVertical: 20 },
  top: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  close: { alignSelf: 'flex-start' },
  version: { fontSize: 83, lineHeight: 84, letterSpacing: -5 },
  change: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1 },
});

export { WhatIsNew, type NewsLine, type WhatIsNewProps };
