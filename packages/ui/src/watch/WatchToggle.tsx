import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice } from '../base';
import { useLabels, useTheme } from '../theme';
import { RowContent } from './RowContent';
import { useRowStyle } from './useRowStyle';

interface WatchToggleProps {
  readonly title: string;
  readonly detail?: string;
  readonly value: boolean;
  readonly onChange: (value: boolean) => void;
  readonly disabled?: boolean;
}

const WatchToggle: FC<WatchToggleProps> = ({
  title,
  detail,
  value,
  onChange,
  disabled = false,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const row = useRowStyle();

  return (
    <Choice
      role="switch"
      label={detail === undefined ? title : labels.joined([title, detail])}
      checked={value}
      disabled={disabled}
      onPress={() => onChange(!value)}
      style={[row, { backgroundColor: colors.surface }]}
    >
      <RowContent
        title={title}
        detail={detail}
        end={
          <View
            style={[
              styles.track,
              value
                ? [styles.on, { backgroundColor: colors.primary, borderColor: colors.primary }]
                : { backgroundColor: colors.canvas, borderColor: colors.line },
            ]}
          >
            <View
              style={[styles.thumb, { backgroundColor: value ? colors.onPrimary : colors.muted }]}
            />
          </View>
        }
      />
    </Choice>
  );
};

const styles = StyleSheet.create({
  track: {
    width: 40,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    padding: 2,
    flexDirection: 'row',
  },
  on: { justifyContent: 'flex-end' },
  thumb: { width: 18, height: 18, borderRadius: 9 },
});

export { WatchToggle, type WatchToggleProps };
