import { useImperativeHandle, useRef, type FC, type Ref } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type HostInstance,
  type StyleProp,
  type TextInputInstance,
  type TextInputProps,
  type TextStyle,
} from 'react-native';

import { giveFocus, rememberFocus } from './remoteFocus';
import { stillOnTv } from './stillOnTv';

interface RemoteTextInputProps extends TextInputProps {
  readonly ref?: Ref<TextInputInstance> | undefined;
}

const DOT = '•';

/** Where the remote goes when the keyboard closes. */
const next: { view: HostInstance | null } = { view: null };

/** The part of a style that a view would not pass on to the text inside it. */
const lettersOf = (style: StyleProp<TextStyle>): TextStyle => {
  const {
    color,
    direction,
    fontFamily,
    fontSize,
    fontVariant,
    fontWeight,
    letterSpacing,
    lineHeight,
    textAlign,
    writingDirection,
  } = StyleSheet.flatten(style) ?? {};
  return {
    ...(color !== undefined && { color }),
    ...(direction !== undefined && { direction }),
    ...(fontFamily !== undefined && { fontFamily }),
    ...(fontSize !== undefined && { fontSize }),
    ...(fontVariant !== undefined && { fontVariant }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(letterSpacing !== undefined && { letterSpacing }),
    ...(lineHeight !== undefined && { lineHeight }),
    ...(textAlign !== undefined && { textAlign }),
    ...(writingDirection !== undefined && { writingDirection }),
  };
};

/**
 * An Apple TV paints a white pill over an input that has the focus, and none of it can be styled.
 * So this shows the text by itself, and has an unseen input that opens the keyboard. `onFocus` and
 * `onBlur` tell when the remote comes and goes. `focus()` brings the remote here, and a press opens
 * the keyboard.
 */
const RemoteTextInput: FC<RemoteTextInputProps> = ({
  ref,
  value = '',
  placeholder,
  placeholderTextColor,
  secureTextEntry = false,
  multiline = false,
  editable = true,
  autoFocus = false,
  maxFontSizeMultiplier,
  role,
  'aria-label': label,
  'aria-disabled': isDisabled,
  onFocus,
  onBlur,
  style,
  ...inputProps
}) => {
  const box = useRef<HostInstance>(null);
  const input = useRef<TextInputInstance>(null);
  const isEmpty = value === '';
  const shown = secureTextEntry ? DOT.repeat(value.length) : value;

  // An input that starts while the keyboard of another is open locks the remote on that one.
  const bringRemote = (): void => {
    const open = TextInput.State.currentlyFocusedInput();
    next.view = box.current;
    if (open) open.blur();
    else giveFocus(box.current);
  };

  useImperativeHandle<TextInputInstance | null, TextInputInstance | null>(
    ref,
    () => input.current && Object.assign(input.current, { focus: bringRemote }),
    [],
  );

  return (
    <Pressable
      {...stillOnTv}
      ref={box}
      role={role ?? 'button'}
      aria-label={label ?? placeholder}
      aria-valuetext={shown}
      aria-disabled={isDisabled ?? !editable}
      disabled={!editable}
      hasTVPreferredFocus={autoFocus}
      onPress={() => {
        next.view = box.current;
        if (input.current !== null) TextInput.State.focusTextInput(input.current);
      }}
      onFocus={(event) => {
        rememberFocus(event.currentTarget);
        onFocus?.(event);
      }}
      onBlur={onBlur}
      style={[!multiline && styles.line, style]}
    >
      <Text
        numberOfLines={multiline ? undefined : 1}
        maxFontSizeMultiplier={maxFontSizeMultiplier}
        style={[lettersOf(style), isEmpty && { color: placeholderTextColor }]}
      >
        {isEmpty ? placeholder : shown}
      </Text>
      <TextInput
        {...inputProps}
        ref={input}
        value={value}
        placeholder={label ?? placeholder}
        secureTextEntry={secureTextEntry}
        aria-hidden
        onBlur={() => giveFocus(next.view)}
        style={styles.unseen}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  line: { justifyContent: 'center' },
  unseen: { ...StyleSheet.absoluteFill, opacity: 0, pointerEvents: 'none' },
});

export { RemoteTextInput };
