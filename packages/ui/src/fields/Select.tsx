import { useState, type ReactElement } from 'react';

import { type RadioOption } from '../choices';
import { Field, type FieldMessages } from './Field';
import { OptionSheet } from './OptionSheet';
import { SelectBox } from './SelectBox';

interface SelectProps<Value extends string> extends FieldMessages {
  readonly label: string;
  /** A search field appears above the list when there are more than eight. */
  readonly options: readonly RadioOption<Value>[];
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
  readonly placeholder?: string;
  readonly disabled?: boolean;
}

const Select = <Value extends string>({
  label,
  options,
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  success,
  hint,
}: SelectProps<Value>): ReactElement => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <Field label={label} error={error} success={success} hint={hint}>
        <SelectBox
          label={label}
          text={options.find((option) => option.value === value)?.label}
          placeholder={placeholder}
          isOpen={isOpen}
          isWrong={error !== undefined}
          disabled={disabled}
          onPress={() => setIsOpen(true)}
        />
      </Field>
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

export { Select, type SelectProps };
