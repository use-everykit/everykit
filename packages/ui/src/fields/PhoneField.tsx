import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group } from '../base';
import { useLabels, verbatim } from '../theme';
import { Field, type FieldMessages } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { OptionSheet } from './OptionSheet';
import { readPhone, type PhoneCountry, type PhoneNumber } from './phone';
import { SelectBox } from './SelectBox';

interface PhoneFieldProps extends InputProps, FieldMessages {
  readonly label: string;
  readonly countries: readonly PhoneCountry[];
  readonly value: PhoneNumber;
  readonly onChange: (value: PhoneNumber) => void;
  readonly disabled?: boolean;
}

const PhoneField: FC<PhoneFieldProps> = ({
  label,
  countries,
  value,
  onChange,
  disabled = false,
  error,
  success,
  hint,
  ...boxProps
}) => {
  const labels = useLabels();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const chosen = countries.find(({ code }) => code === value.country);

  return (
    <>
      <Field label={label} error={error} success={success} hint={hint}>
        <Group direction="row">
          <SelectBox
            label={labels.countryCode}
            text={chosen && verbatim(`${chosen.code} +${chosen.dialCode}`)}
            isOpen={isOpen}
            disabled={disabled}
            onPress={() => setIsOpen(true)}
          />
          <FieldBox
            {...(chosen?.example !== undefined && { placeholder: chosen.example })}
            autoComplete="tel"
            {...boxProps}
            label={label}
            value={value.number}
            onChange={(typed) => onChange(readPhone(typed, value.country, countries))}
            keyboardType="phone-pad"
            disabled={disabled}
            isWrong={error !== undefined}
            isLeftToRight
            style={styles.box}
          />
        </Group>
      </Field>
      {isOpen && (
        <OptionSheet
          title={labels.countryCode}
          options={countries.map(({ code, name, dialCode }) => ({
            value: code,
            label: name,
            end: verbatim(`+${dialCode}`),
          }))}
          value={value.country}
          onChange={(country) => onChange({ ...value, country })}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  box: { flex: 1 },
});

export { PhoneField, type PhoneFieldProps };
