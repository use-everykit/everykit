import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '../icons';
import { useTheme } from '../theme';

interface CheckMarkProps {
  /** `mixed` draws a line in place of the tick. */
  readonly checked: boolean | 'mixed';
}

/** The box of a row that can be ticked off. The row itself takes the press. */
const CheckMark: FC<CheckMarkProps> = ({ checked }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.box,
        checked === false
          ? { backgroundColor: colors.canvas, borderWidth: 2, borderColor: colors.line }
          : { backgroundColor: colors.primary },
      ]}
    >
      {checked !== false && (
        <Icon name={checked === 'mixed' ? 'minus' : 'check'} size={19} color="onPrimary" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    minWidth: 27,
    minHeight: 27,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { CheckMark };
