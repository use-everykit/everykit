import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Text, type TextProps } from '../base';

/** The small text around a chart, which has little room to grow. */
const AxisText: FC<TextProps> = ({ style, ...textProps }) => {
  return <Text maxFontSizeMultiplier={1.4} {...textProps} style={[styles.text, style]} />;
};

const styles = StyleSheet.create({
  text: { fontSize: 13.5, lineHeight: 18 },
});

export { AxisText };
