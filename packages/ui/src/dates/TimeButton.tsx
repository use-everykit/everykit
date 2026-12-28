import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { Pressable } from '../base';
import { useLocale } from '../theme';
import { formatTime } from './format';
import { TimeSheet } from './TimeSheet';

interface TimeButtonProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (time: string) => void;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** Opens a sheet to pick another time. */
const TimeButton: FC<TimeButtonProps> = ({ label, value, onChange, style, children }) => {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <Pressable
        role="button"
        aria-label={`${label}, ${formatTime(value, locale)}`}
        onPress={() => setIsOpen(true)}
        style={({ pressed }) => [style, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
      <TimeSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={label}
        value={value}
        onChange={onChange}
      />
    </>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
});

export { TimeButton, type TimeButtonProps };
