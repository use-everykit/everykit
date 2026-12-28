import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@everykit/ui';

interface PhoneFrameProps {
  readonly label: string;
  readonly children: ReactNode;
}

const PhoneFrame: FC<PhoneFrameProps> = ({ label, children }) => {
  const { colors } = useTheme();

  return (
    <View
      role="region"
      aria-label={label}
      style={[styles.phone, { borderColor: colors.line, backgroundColor: colors.canvas }]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  phone: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 320,
    maxWidth: 400,
    minHeight: 740,
    borderWidth: 6,
    borderRadius: 44,
    overflow: 'hidden',
  },
});

export { PhoneFrame };
