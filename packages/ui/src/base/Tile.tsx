import { type FC, type ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../theme';
import { Choice, type ChoiceProps } from './Choice';
import { usePlaceStyle } from './place';
import { Text } from './Text';

interface TileProps extends Omit<ChoiceProps, 'children' | 'role' | 'style'> {
  readonly role?: ChoiceProps['role'];
  /** The label when left out. */
  readonly children?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}

/** One square of a joined row or grid that can be on or off. */
const Tile: FC<TileProps> = ({
  role = 'radio',
  label,
  checked,
  children,
  style,
  ...choiceProps
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const isOn = checked !== false;

  return (
    <Choice
      {...choiceProps}
      role={role}
      label={label}
      checked={checked}
      style={[
        styles.tile,
        place,
        { backgroundColor: isOn ? colors.primary : colors.surface },
        style,
      ]}
    >
      {children ?? (
        <Text
          weight={isOn ? 'semibold' : 'regular'}
          color={isOn ? 'onPrimary' : 'ink'}
          style={styles.label}
        >
          {label}
        </Text>
      )}
    </Choice>
  );
};

const styles = StyleSheet.create({
  tile: { minHeight: 50, alignItems: 'center', justifyContent: 'center', padding: 4 },
  label: { textAlign: 'center' },
});

export { Tile, type TileProps };
