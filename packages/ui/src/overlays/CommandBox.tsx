import { useState, type FC } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type KeyDownEvent,
  type TextInputKeyPressEvent,
} from 'react-native';

import { IconButton } from '../actions';
import {
  claimKeys,
  fontStyle,
  inputFit,
  inputReach,
  TextInput,
  useInputRing,
  useInputSide,
  usePlaceStyle,
} from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface CommandBoxProps {
  readonly placeholder: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly listId: string;
  readonly selectedId: string | undefined;
  readonly onKey: (event: KeyDownEvent | TextInputKeyPressEvent) => void;
  readonly onSubmit: () => void;
  readonly onClose: () => void;
}

/** A field on the Mac tells of them through `onKeyDown` only. */
const ARROWS = claimKeys('ArrowUp', 'ArrowDown');

const CommandBox: FC<CommandBoxProps> = ({
  value,
  onChange,
  placeholder,
  listId,
  selectedId,
  onKey,
  onSubmit,
  onClose,
}) => {
  const { colors, fonts } = useTheme();
  const side = useInputSide();
  const labels = useLabels();
  const place = usePlaceStyle();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);
  const listProps = { 'aria-controls': listId, 'aria-activedescendant': selectedId };

  return (
    <View style={[styles.box, place, { backgroundColor: colors.surface }, ring]}>
      <Icon name="search" size={19} />
      <TextInput
        {...inputReach}
        {...(Platform.OS === 'web' && listProps)}
        role="combobox"
        aria-label={placeholder}
        aria-expanded
        autoFocus={Platform.OS !== 'web'}
        autoCorrect={false}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        selectionColor={colors.primary}
        returnKeyType="go"
        submitBehavior="submit"
        onChangeText={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...(Platform.OS === 'macos' ? { ...ARROWS, onKeyDown: onKey } : { onKeyPress: onKey })}
        onSubmitEditing={onSubmit}
        style={[styles.input, fontStyle(fonts, 'regular'), side, { color: colors.ink }, inputFit]}
      />
      <IconButton icon="x" label={labels.close} variant="plain" size="small" onPress={onClose} />
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingStart: 14,
    paddingEnd: 7,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 54,
    padding: 0,
    fontSize: 17,
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
});

export { CommandBox, type CommandBoxProps };
