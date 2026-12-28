import { useState, type FC } from 'react';
import { StyleSheet, type TextInputProps } from 'react-native';

import { Group, type Option } from '../base';
import { useLabels } from '../theme';
import { addressLayout, type Address, type AddressPart } from './addressLayout';
import { Field } from './Field';
import { FieldBox } from './FieldBox';
import { OptionSheet } from './OptionSheet';
import { SelectBox } from './SelectBox';

interface AddressFieldProps {
  readonly label: string;
  /** Two-letter codes and the names to show. */
  readonly countries: readonly Option<string>[];
  readonly value: Address;
  readonly onChange: (value: Address) => void;
  /** Other names for some parts, such as "ZIP code" for the postcode. */
  readonly names?: Readonly<Partial<Record<AddressPart, string>>>;
  readonly error?: string | undefined;
  readonly hint?: string;
}

const AUTOCOMPLETE: Readonly<Record<AddressPart, NonNullable<TextInputProps['autoComplete']>>> = {
  street: 'address-line1',
  building: 'address-line2',
  district: 'off',
  postcode: 'postal-code',
  town: 'postal-address-locality',
  region: 'postal-address-region',
};

/** Its parts change order with the country, as they do on an envelope. */
const AddressField: FC<AddressFieldProps> = ({
  label,
  countries,
  value,
  onChange,
  names,
  error,
  hint,
}) => {
  const labels = useLabels();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const partNames: Readonly<Record<AddressPart, string>> = {
    street: labels.addressStreet,
    building: labels.addressBuilding,
    district: labels.addressDistrict,
    postcode: labels.addressPostcode,
    town: labels.addressTown,
    region: labels.addressRegion,
    ...names,
  };

  return (
    <>
      <Field label={label} error={error} hint={hint}>
        <SelectBox
          label={labels.country}
          text={countries.find((country) => country.value === value.country)?.label}
          hasCaption
          isOpen={isOpen}
          onPress={() => setIsOpen(true)}
          style={styles.country}
        />
        {addressLayout(value.country).map((row) => (
          <Group key={row.join()} direction="row">
            {row.map((part) => (
              <FieldBox
                key={part}
                label={partNames[part]}
                hasCaption
                value={value[part] ?? ''}
                onChange={(text) => onChange({ ...value, [part]: text })}
                autoComplete={AUTOCOMPLETE[part]}
                autoCapitalize={part === 'postcode' ? 'characters' : 'words'}
                style={styles.part}
              />
            ))}
          </Group>
        ))}
      </Field>
      {isOpen && (
        <OptionSheet
          title={labels.country}
          options={countries}
          value={value.country}
          onChange={(country) => onChange({ ...value, country })}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  country: { minHeight: 66 },
  part: { flex: 1, minHeight: 66 },
});

export { AddressField, type AddressFieldProps };
