import { type ReactElement, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  ALONE,
  BUTTON_GAP,
  PlaceContext,
  Pressable,
  RING_INSIDE,
  SideScroll,
  Text,
  useArrowKeys,
  type Option,
} from '../base';
import { useTheme } from '../theme';

interface TabsProps<Value extends string> {
  readonly label: string;
  readonly options: readonly Option<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
  /** What belongs to the chosen tab. */
  readonly children: ReactNode;
}

const Tabs = <Value extends string>({
  label,
  options,
  value,
  onChange,
  children,
}: TabsProps<Value>): ReactElement => {
  const { colors, corners } = useTheme();
  const isFirst = options[0]?.value === value;

  const select = (index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  };

  const keysFor = useArrowKeys({
    count: options.length,
    direction: 'row',
    onPress: select,
    onMove: select,
  });

  return (
    <View>
      <SideScroll style={styles.scroll}>
        <View role="tablist" aria-label={label} style={styles.tabs}>
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <Pressable
                {...keysFor(index)}
                key={option.value}
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onPress={() => onChange(option.value)}
                style={({ pressed }) => [
                  styles.tab,
                  { borderTopStartRadius: corners.outer, borderTopEndRadius: corners.outer },
                  isSelected && { backgroundColor: colors.surface },
                  pressed && styles.pressed,
                ]}
              >
                <Text weight={isSelected ? 'semibold' : 'regular'} maxFontSizeMultiplier={1.7}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SideScroll>
      <View
        role="tabpanel"
        aria-label={options.find((option) => option.value === value)?.label}
        style={[
          styles.panel,
          {
            borderRadius: corners.outer,
            // The first tab runs into the corner of the panel.
            borderTopStartRadius: isFirst ? 0 : corners.outer,
            backgroundColor: colors.surface,
          },
        ]}
      >
        <PlaceContext value={ALONE}>{children}</PlaceContext>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  tabs: { flexDirection: 'row', gap: BUTTON_GAP },
  tab: {
    outlineOffset: RING_INSIDE,
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  panel: { padding: 17 },
  pressed: { opacity: 0.75 },
});

export { Tabs, type TabsProps };
