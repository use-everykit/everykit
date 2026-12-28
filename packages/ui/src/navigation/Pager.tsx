import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, Menu, type MenuTrigger } from '../actions';
import { Group, Pressable, Text, useNumber, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface PagerProps {
  /** Counts from one. */
  readonly page: number;
  readonly count: number;
  readonly onChange: (page: number) => void;
}

interface PageButtonProps extends MenuTrigger {
  readonly label: string;
  readonly text: string;
}

const PageButton: FC<PageButtonProps> = ({ label, text, ...trigger }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      {...trigger}
      role="button"
      aria-label={label}
      style={({ pressed }) => [
        styles.page,
        place,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text weight="semibold" style={styles.text}>
        {text}
      </Text>
      <Icon name="down" size={19} />
    </Pressable>
  );
};

/** One page back or on, or straight to any of them. */
const Pager: FC<PagerProps> = ({ page, count, onChange }) => {
  const labels = useLabels();
  const number = useNumber();
  const label = labels.page(page, count);

  const pages = Array.from({ length: count }, (_, index) => ({
    label: number(index + 1),
    selected: index + 1 === page,
    onPress: (): void => onChange(index + 1),
  }));

  return (
    <Group direction="row" role="navigation" aria-label={label}>
      <IconButton
        icon="back"
        label={labels.pageBefore}
        disabled={page <= 1}
        onPress={() => onChange(page - 1)}
      />
      <View style={styles.middle}>
        <Menu label={label} items={pages}>
          {(trigger) => <PageButton {...trigger} label={label} text={labels.outOf(page, count)} />}
        </Menu>
      </View>
      <IconButton
        icon="next"
        label={labels.pageAfter}
        disabled={page >= count}
        onPress={() => onChange(page + 1)}
      />
    </Group>
  );
};

const styles = StyleSheet.create({
  middle: { flex: 1 },
  page: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  text: { flex: 1 },
  pressed: { opacity: 0.75 },
});

export { Pager, type PagerProps };
