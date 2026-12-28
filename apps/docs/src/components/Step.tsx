import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useTheme } from '@everykit/ui';

interface StepProps {
  readonly number: number;
  readonly title: string;
  readonly children: ReactNode;
}

/** One of several things to do in order. */
const Step: FC<StepProps> = ({ number, title, children }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.step}>
      <View style={styles.heading}>
        <View style={[styles.number, { backgroundColor: colors.tint }]}>
          <Text weight="semibold" color="onTint">
            {number}
          </Text>
        </View>
        <Text weight="semibold" role="heading" aria-level={3} style={styles.title}>
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  step: { gap: 14, paddingBottom: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  number: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 10,
  },
  title: { flex: 1, fontSize: 19, lineHeight: 26 },
});

export { Step };
