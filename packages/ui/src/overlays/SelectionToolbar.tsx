import { memo, type FC, type ReactElement } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Choice, Group, toggled, usePlaceStyle, useStableHandler, type IconOption } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface SelectionToolbarProps<Value extends string> {
  readonly label: string;
  readonly tools: readonly IconOption<Value>[];
  /** The styles that the selected words have. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

interface ToolProps {
  readonly icon: IconName;
  readonly label: string;
  readonly index: number;
  readonly checked: boolean;
  readonly onToggle: (index: number) => void;
}

/** A press must not take the focus from the text, as the selection would go with it. */
const keepSelection = {
  onMouseDown: (event: Event): void => event.preventDefault(),
};

const Tool: FC<ToolProps> = ({ icon, label, index, checked, onToggle }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Choice
      role="checkbox"
      label={label}
      checked={checked}
      onPress={() => onToggle(index)}
      style={[styles.tool, place, { backgroundColor: checked ? colors.tint : colors.ink }]}
    >
      <Icon name={icon} color={checked ? 'onTint' : 'canvas'} />
    </Choice>
  );
};

const MemoTool = memo(Tool);

/** Floats next to selected words. Whoever draws the text knows where they are and places it. */
const SelectionToolbar = <Value extends string>({
  label,
  tools,
  value,
  onChange,
}: SelectionToolbarProps<Value>): ReactElement => {
  const toggle = useStableHandler((index: number): void => {
    const tool = tools[index];
    if (tool !== undefined) onChange(toggled(value, tool.value));
  });

  return (
    <View {...(Platform.OS === 'web' && keepSelection)} style={styles.toolbar}>
      <Group direction="row" role="toolbar" aria-label={label}>
        {tools.map((tool, index) => (
          <MemoTool
            key={tool.value}
            icon={tool.icon}
            label={tool.label}
            index={index}
            checked={value.includes(tool.value)}
            onToggle={toggle}
          />
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  toolbar: { alignSelf: 'center', maxWidth: '100%' },
  tool: {
    minHeight: 48,
    flexShrink: 1,
    width: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { SelectionToolbar, type SelectionToolbarProps };
