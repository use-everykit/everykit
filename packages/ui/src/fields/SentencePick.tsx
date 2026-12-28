import { useState, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import { Pressable } from '../base';
import { type RadioOption } from '../choices';
import { OptionSheet } from './OptionSheet';
import { SentenceGap } from './SentenceGap';

interface SentencePickProps<Value extends string> {
  /** What is picked here, such as "Days". */
  readonly label: string;
  /** Worded to fit into the sentence, such as "every day". */
  readonly options: readonly RadioOption<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

const SentencePick = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SentencePickProps<Value>): ReactElement => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const text = options.find((option) => option.value === value)?.label ?? '';

  return (
    <>
      <Pressable
        role="button"
        aria-label={`${label}, ${text}`}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(true)}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <SentenceGap>{text}</SentenceGap>
      </Pressable>
      {isOpen && (
        <OptionSheet
          title={label}
          options={options}
          value={value}
          onChange={onChange}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
});

export { SentencePick, type SentencePickProps };
