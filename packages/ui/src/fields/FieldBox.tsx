import { useState, type FC, type ReactNode, type Ref } from 'react';
import {
  StyleSheet,
  View,
  type StyleProp,
  type TextInputBlurEvent,
  type TextInputFocusEvent,
  type TextInputInstance,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import {
  ALONE,
  fontStyle,
  inputFit,
  inputReach,
  isAppleTv,
  PlaceContext,
  Text,
  TextInput,
  useInputRing,
  useInputSide,
  usePlaceStyle,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useScript, useTheme } from '../theme';
import { GrowingInput } from './GrowingInput';

interface InputProps extends Omit<
  TextInputProps,
  | 'defaultValue'
  | 'editable'
  | 'multiline'
  | 'numberOfLines'
  | 'onChange'
  | 'onChangeText'
  | 'style'
  | 'value'
> {
  readonly ref?: Ref<TextInputInstance> | undefined;
}

interface FieldBoxProps extends InputProps {
  readonly label: string;
  readonly value: string;
  readonly onChange?: ((value: string) => void) | undefined;
  readonly icon?: IconName;
  /** The least number of lines. More than one lets the text wrap. */
  readonly lines?: number;
  /** Lets the text wrap even when the field starts with one line. */
  readonly wraps?: boolean;
  readonly disabled?: boolean;
  readonly isWrong?: boolean;
  /** Shows the label in small letters above the text. */
  readonly hasCaption?: boolean;
  /** For numbers, codes and passwords. Email and web addresses run that way by themselves. */
  readonly isLeftToRight?: boolean;
  /** Before the text, such as the sign of a currency. */
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  /** Before the text, on as many lines as they need. */
  readonly tokens?: ReactNode;
  /** Less for a button at the end, which has room of its own. */
  readonly endPadding?: number;
  readonly style?: StyleProp<ViewStyle>;
  readonly inputStyle?: StyleProp<TextStyle>;
}

const PADDING: number = 16;

const FieldBox: FC<FieldBoxProps> = ({
  label,
  value,
  onChange,
  icon,
  lines = 1,
  wraps,
  disabled = false,
  isWrong = false,
  hasCaption = false,
  isLeftToRight = false,
  leading,
  trailing,
  tokens,
  endPadding = PADDING,
  style,
  inputStyle,
  onFocus,
  onBlur,
  ...inputProps
}) => {
  const { colors, fonts } = useTheme();
  const place = usePlaceStyle();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);
  const isMarked = isFocused && !isAppleTv;
  const borderWidth = isMarked ? 3 : isWrong ? 2.5 : 1.5;
  const border = isWrong ? colors.bad : isMarked ? colors.primary : colors.line;
  const isMachineRead =
    inputProps.keyboardType === 'email-address' || inputProps.keyboardType === 'url';
  const side = useInputSide(isLeftToRight || isMachineRead);
  const { isJoined } = useScript();
  const shared = {
    placeholderTextColor: colors.muted,
    selectionColor: colors.primary,
    'aria-label': label,
    'aria-disabled': disabled,
    ...inputProps,
    value,
    editable: !disabled,
    onChangeText: onChange,
    onFocus: (event: TextInputFocusEvent): void => {
      setIsFocused(true);
      onFocus?.(event);
    },
    onBlur: (event: TextInputBlurEvent): void => {
      setIsFocused(false);
      onBlur?.(event);
    },
  };

  const isTall = wraps ?? lines > 1;
  const input = isTall ? (
    <GrowingInput {...shared} lines={lines} textStyle={[side, inputStyle]} />
  ) : (
    <TextInput
      {...(!hasCaption && inputReach)}
      {...shared}
      style={[
        styles.text,
        fontStyle(fonts, 'regular'),
        { color: colors.ink },
        side,
        hasCaption ? styles.captioned : styles.input,
        tokens !== undefined && styles.besideTokens,
        !hasCaption && inputFit,
        inputStyle,
        isJoined && styles.joined,
      ]}
    />
  );

  return (
    <View
      style={[
        styles.box,
        place,
        {
          backgroundColor: colors.surface,
          borderColor: border,
          borderWidth,
          // Keeps the text still while the border changes.
          paddingStart: PADDING - borderWidth,
          paddingEnd: endPadding - borderWidth,
        },
        isTall && styles.tall,
        tokens !== undefined && styles.withTokens,
        disabled && styles.disabled,
        style,
        ring,
      ]}
    >
      {icon !== undefined && <Icon name={icon} color="muted" />}
      {leading}
      {tokens}
      {hasCaption ? (
        <View style={styles.column}>
          <Text variant="small" color="muted" maxFontSizeMultiplier={1.4} aria-hidden>
            {label}
          </Text>
          {input}
        </View>
      ) : (
        input
      )}
      <PlaceContext value={ALONE}>{trailing}</PlaceContext>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 11 },
  tall: { alignItems: 'flex-start', paddingVertical: 13 },
  withTokens: { flexWrap: 'wrap', gap: 7, paddingVertical: 7 },
  disabled: { opacity: 0.55 },
  column: { flex: 1, minWidth: 0, justifyContent: 'center', paddingVertical: 7 },
  text: { padding: 0, fontSize: 17, outlineStyle: 'solid', outlineWidth: 0 },
  input: { flex: 1, minWidth: 0, alignSelf: 'stretch' },
  joined: { letterSpacing: 0 },
  captioned: { width: '100%', minHeight: 26 },
  besideTokens: { flexGrow: 1, flexShrink: 1, flexBasis: 64, minHeight: 38 },
});

export { FieldBox, type FieldBoxProps, type InputProps };
