import { memo, useRef, useState, type FC, type ReactElement } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { IconButton } from '../actions';
import {
  Choice,
  fontStyle,
  inputFit,
  inputReach,
  isAppleTv,
  radioKeys,
  tabStop,
  Text,
  TextInput,
  useInputRing,
  useInputSide,
  useInsets,
  useStableHandler,
  type Option,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface SearchHeaderProps<Scope extends string> {
  /** Names the field and shows in it while it is empty. */
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onBack: () => void;
  readonly scopes: readonly Option<Scope>[];
  readonly scope: Scope;
  readonly onScopeChange: (scope: Scope) => void;
}

interface ScopeChipProps {
  readonly label: string;
  readonly icon: IconName | undefined;
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const ScopeChip: FC<ScopeChipProps> = ({ label, icon, index, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const color = checked ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[styles.chip, { backgroundColor: checked ? colors.primary : colors.surface }]}
    >
      {icon !== undefined && <Icon name={icon} size={19} color={color} />}
      <Text weight={checked ? 'semibold' : 'regular'} color={color} style={styles.chipLabel}>
        {label}
      </Text>
    </Choice>
  );
};

const MemoScopeChip = memo(ScopeChip);

const SearchHeader = <Scope extends string>({
  label,
  value,
  onChange,
  onBack,
  scopes,
  scope,
  onScopeChange,
}: SearchHeaderProps<Scope>): ReactElement => {
  const { colors, corners, fonts } = useTheme();
  const side = useInputSide();
  const labels = useLabels();
  const { top } = useInsets();
  const input = useRef<TextInputInstance>(null);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);
  const isMarked = isFocused && !isAppleTv;
  const borderWidth = isMarked ? 3 : 1.5;

  const stop = tabStop(scopes, scope);
  const pick = useStableHandler((index: number): void => {
    const option = scopes[index];
    if (option !== undefined) onScopeChange(option.value);
  });

  const clear = (): void => {
    onChange('');
    input.current?.focus();
  };

  return (
    <View style={[styles.header, { paddingTop: top + 8 }]}>
      <View
        style={[
          styles.box,
          {
            borderWidth,
            borderColor: isMarked ? colors.primary : colors.line,
            borderRadius: corners.outer,
            backgroundColor: colors.surface,
            // Keeps the text still while the border changes.
            paddingHorizontal: 5 - borderWidth,
          },
          ring,
        ]}
      >
        <IconButton
          icon="back"
          label={labels.back}
          variant="plain"
          size="small"
          onPress={onBack}
          style={styles.button}
        />
        <TextInput
          {...inputReach}
          ref={input}
          role="searchbox"
          aria-label={label}
          placeholder={label}
          placeholderTextColor={colors.muted}
          selectionColor={colors.primary}
          autoCorrect={false}
          returnKeyType="search"
          value={value}
          onChangeText={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[styles.input, fontStyle(fonts, 'regular'), side, { color: colors.ink }, inputFit]}
        />
        {value !== '' && (
          <IconButton
            icon="x"
            label={labels.clear}
            variant="plain"
            size="small"
            onPress={clear}
            style={styles.button}
          />
        )}
      </View>
      <View {...radioKeys} role="radiogroup" aria-label={labels.searchIn} style={styles.chips}>
        {scopes.map((option, index) => (
          <MemoScopeChip
            key={option.value}
            label={option.label}
            icon={option.icon}
            index={index}
            checked={option.value === scope}
            isTabStop={option.value === stop}
            onPick={pick}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { gap: 10, paddingBottom: 8 },
  box: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 4 },
  button: { minWidth: 44, minHeight: 44 },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    padding: 0,
    fontSize: 17,
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  chipLabel: { flexShrink: 1 },
});

export { SearchHeader, type SearchHeaderProps };
