import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, Group, radioKeys, tabStop, Text, usePlaceStyle, useStableHandler } from '../base';
import { useTheme } from '../theme';
import { RadioMark } from './RadioMark';

interface Language<Code extends string> {
  /** A language tag such as pt or uk. */
  readonly value: Code;
  /** The name in the language itself, such as Português. */
  readonly label: string;
  /** The name in the language of the app. */
  readonly translation: string;
}

interface LanguagePickerProps<Code extends string> {
  readonly label: string;
  readonly options: readonly Language<Code>[];
  readonly value: Code;
  readonly onChange: (value: Code) => void;
}

interface LanguageRowProps {
  readonly code: string;
  readonly label: string;
  readonly translation: string;
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const LanguageRow: FC<LanguageRowProps> = ({
  code,
  label,
  translation,
  index,
  checked,
  isTabStop,
  onPick,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Choice
      role="radio"
      label={`${label}, ${translation}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[styles.row, place, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <View style={styles.names}>
        <Text
          variant="heading"
          role="none"
          color={checked ? 'onTint' : 'ink'}
          accessibilityLanguage={code}
          style={styles.ownName}
        >
          {label}
        </Text>
        <Text variant="small" color={checked ? 'onTint' : 'muted'}>
          {translation}
        </Text>
      </View>
      <RadioMark checked={checked} />
    </Choice>
  );
};

const MemoLanguageRow = memo(LanguageRow);

const LanguagePicker = <Code extends string>({
  label,
  options,
  value,
  onChange,
}: LanguagePickerProps<Code>): ReactElement => {
  const stop = tabStop(options, value);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  });

  return (
    <Group {...radioKeys} role="radiogroup" aria-label={label}>
      {options.map((language, index) => (
        <MemoLanguageRow
          key={language.value}
          code={language.value}
          label={language.label}
          translation={language.translation}
          index={index}
          checked={language.value === value}
          isTabStop={language.value === stop}
          onPick={pick}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  names: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 12,
  },
  // The font of the app seldom has the letters of every language.
  ownName: { fontFamily: 'System', fontWeight: '400' },
});

export { LanguagePicker, type Language, type LanguagePickerProps };
