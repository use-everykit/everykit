import { type FC } from 'react';

import { useLabels } from '../theme';
import { Field } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { checkIban, formatIban, readIban } from './iban';

interface IbanFieldProps extends InputProps {
  readonly label: string;
  /** Without spaces. */
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Replaces what the field says about the check digits. */
  readonly error?: string | undefined;
}

const IbanField: FC<IbanFieldProps> = ({ label, value, onChange, error, ...inputProps }) => {
  const labels = useLabels();
  const state = checkIban(value);
  const problem = error ?? (state.kind === 'wrong' ? labels.ibanWrong : undefined);

  return (
    <Field
      label={label}
      error={problem}
      success={state.kind === 'matches' ? labels.ibanMatches : undefined}
      hint={state.kind === 'short' ? labels.ibanLeft(state.missing) : labels.ibanStart}
    >
      <FieldBox
        {...inputProps}
        label={label}
        value={formatIban(value)}
        onChange={(typed) => onChange(readIban(typed))}
        icon="bank"
        wraps
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect={false}
        spellCheck={false}
        isLeftToRight
        isWrong={problem !== undefined}
      />
    </Field>
  );
};

export { IbanField, type IbanFieldProps };
