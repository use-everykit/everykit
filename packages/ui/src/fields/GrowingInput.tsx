import { type FC, type Ref } from 'react';
import {
  StyleSheet,
  View,
  type StyleProp,
  type TextInputInstance,
  type TextInputProps,
  type TextStyle,
} from 'react-native';

import { fontStyle, lineFit, Text, TextInput, useInputSide } from '../base';
import { fitToScript, useFontScale, useScript, useTheme } from '../theme';

interface GrowingInputProps extends Omit<TextInputProps, 'multiline' | 'style' | 'value'> {
  readonly ref?: Ref<TextInputInstance> | undefined;
  readonly value: string;
  readonly lines?: number;
  /** Scrolls beyond this many. */
  readonly maxLines?: number;
  readonly textStyle?: StyleProp<TextStyle>;
}

const GrowingInput: FC<GrowingInputProps> = ({
  value,
  lines = 1,
  maxLines = Infinity,
  textStyle,
  ...inputProps
}) => {
  const { colors, fonts } = useTheme();
  const fontScale = useFontScale();
  const plain: StyleProp<TextStyle> = [
    styles.text,
    fontStyle(fonts, 'regular'),
    useInputSide(),
    textStyle,
  ];
  const text: StyleProp<TextStyle> = [plain, fitToScript(plain, useScript())];
  const { lineHeight = 0 }: TextStyle = StyleSheet.flatten(text) ?? {};

  return (
    <View
      style={[
        styles.lines,
        { minHeight: lines * lineHeight, maxHeight: maxLines * lineHeight * fontScale },
      ]}
    >
      {/* A text area does not grow on the web, so the same text below it sets the height. */}
      <Text aria-hidden style={[text, styles.unseen]}>{`${value} `}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        selectionColor={colors.primary}
        {...inputProps}
        value={value}
        multiline
        style={[text, lineFit(text, fontScale), { color: colors.ink }, styles.input]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  lines: { flexGrow: 1, flexShrink: 1, minWidth: 0, overflow: 'hidden' },
  text: { padding: 0, fontSize: 17, lineHeight: 24, textAlignVertical: 'top' },
  unseen: { opacity: 0 },
  input: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
});

export { GrowingInput, type GrowingInputProps };
