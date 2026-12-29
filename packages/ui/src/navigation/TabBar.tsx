import { type FC, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Menu, type IconAction, type MenuItem } from '../actions';
import {
  BUTTON_GAP,
  PART_GAP,
  PlaceContext,
  Pressable,
  useArrowKeys,
  useInsets,
  useRoom,
  type Place,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useScript, useTheme } from '../theme';
import { LARGEST_LABEL, TabButton, type TabOption } from './TabButton';

/** Opens choices in place of doing one thing. */
interface TabBarChoices {
  readonly icon: IconName;
  readonly label: string;
  readonly items: readonly MenuItem[];
}

interface TabBarProps<Value extends string> {
  readonly label: string;
  readonly options: readonly TabOption<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
  /** A button between the tabs that leaves the page where it is. */
  readonly action?: IconAction | TabBarChoices;
  /** Joined to the top of the bar, such as a `Card` with a player. */
  readonly above?: ReactNode;
  /** `side` suits a tablet and a phone in landscape. */
  readonly placement?: 'bottom' | 'side';
}

interface MiddleButtonProps {
  readonly action: IconAction | TabBarChoices;
  readonly iconOnly: boolean;
}

interface MiddleButtonFaceProps extends Pick<IconAction, 'icon' | 'label' | 'onPress'> {
  readonly 'aria-expanded'?: boolean;
}

const RADIUS: number = 26;
const MARGIN: number = 12;
const PADDING: number = 8;
/** With less room than this for each tab only the icons show. */
const MIN_TAB: number = 44;
/** The same for Arabic, whose words for tabs are wider. */
const JOINED_MIN_TAB: number = 52;

const INSIDE: Place = {
  topStart: false,
  topEnd: false,
  bottomStart: false,
  bottomEnd: false,
  equal: false,
};

const Face: FC<MiddleButtonFaceProps> = ({ icon, label, ...pressableProps }) => {
  const { colors } = useTheme();

  return (
    <Pressable
      {...pressableProps}
      role="button"
      aria-label={label}
      style={({ pressed }) => [
        styles.face,
        { backgroundColor: colors.accent },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} color="onAccent" />
    </Pressable>
  );
};

const MiddleButton: FC<MiddleButtonProps> = ({ action, iconOnly }) => {
  const { icon, label } = action;

  return (
    <View style={iconOnly ? styles.sideFace : styles.share}>
      {'items' in action ? (
        <Menu label={label} items={action.items}>
          {(trigger) => (
            <Face {...trigger} icon={trigger['aria-expanded'] ? 'x' : icon} label={label} />
          )}
        </Menu>
      ) : (
        <Face icon={icon} label={label} onPress={action.onPress} />
      )}
    </View>
  );
};

const TabBar = <Value extends string>({
  label,
  options,
  value,
  onChange,
  action,
  above,
  placement = 'bottom',
}: TabBarProps<Value>): ReactElement => {
  const { colors, corners } = useTheme();
  const insets = useInsets();
  const { room, onLayout } = useRoom(LARGEST_LABEL);
  const leastTab = useScript().isJoined ? JOINED_MIN_TAB : MIN_TAB;
  const isSide = placement === 'side';
  const buttons = options.length + (action === undefined ? 0 : 1);
  const hasLabels =
    !isSide && room >= buttons * (leastTab + BUTTON_GAP) - BUTTON_GAP + (MARGIN + PADDING) * 2;
  const middle = Math.ceil(options.length / 2);

  const select = (index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  };

  const keysFor = useArrowKeys({
    count: options.length,
    direction: isSide ? 'column' : 'row',
    onPress: select,
    onMove: select,
  });

  const tabs = options.map((option, index) => (
    <TabButton
      {...keysFor(index)}
      key={option.value}
      option={option}
      selected={option.value === value}
      iconOnly={isSide}
      hasLabel={hasLabels}
      onPress={() => onChange(option.value)}
    />
  ));

  const bar = (
    <View
      role="tablist"
      aria-label={label}
      aria-orientation={isSide ? 'vertical' : 'horizontal'}
      style={[
        isSide ? styles.sideBar : styles.bar,
        { backgroundColor: colors.surface },
        isSide && {
          paddingTop: insets.top + PADDING,
          paddingBottom: insets.bottom + PADDING,
          paddingStart: insets.start + PADDING,
        },
        above !== undefined && {
          borderTopStartRadius: corners.joined,
          borderTopEndRadius: corners.joined,
        },
      ]}
    >
      {tabs.slice(0, middle)}
      {action !== undefined && <MiddleButton action={action} iconOnly={isSide} />}
      {tabs.slice(middle)}
    </View>
  );

  if (isSide) return bar;

  return (
    <View
      onLayout={onLayout}
      style={[styles.area, { paddingBottom: Math.max(insets.bottom, MARGIN) }]}
    >
      {above !== undefined && (
        <PlaceContext value={INSIDE}>
          <View
            style={[
              styles.above,
              {
                borderBottomStartRadius: corners.joined,
                borderBottomEndRadius: corners.joined,
              },
            ]}
          >
            {above}
          </View>
        </PlaceContext>
      )}
      {bar}
    </View>
  );
};

const styles = StyleSheet.create({
  area: { gap: PART_GAP, paddingHorizontal: MARGIN },
  above: { overflow: 'hidden', borderTopStartRadius: RADIUS, borderTopEndRadius: RADIUS },
  bar: { flexDirection: 'row', gap: BUTTON_GAP, borderRadius: RADIUS, padding: PADDING },
  sideBar: { justifyContent: 'center', gap: BUTTON_GAP, paddingEnd: PADDING },
  share: { flex: 1 },
  sideFace: { minWidth: 48 },
  face: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
  },
  pressed: { opacity: 0.75 },
});

export { TabBar, type TabBarChoices, type TabBarProps };
