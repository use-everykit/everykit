import { type ReactElement } from 'react';

import { Group, radioKeys, tabStop, useStableHandler } from '../base';
import { RadioRow, type RadioOption } from './RadioRow';

interface RadioGroupProps<Value extends string> {
  readonly label: string;
  readonly options: readonly RadioOption<Value>[];
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
}

const RadioGroup = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: RadioGroupProps<Value>): ReactElement => {
  const stop = tabStop(options, value);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  });

  return (
    <Group {...radioKeys} role="radiogroup" aria-label={label}>
      {options.map((option, index) => (
        <RadioRow
          key={option.value}
          label={option.label}
          detail={option.detail}
          end={option.end}
          index={index}
          checked={option.value === value}
          isTabStop={option.value === stop}
          onPick={pick}
        />
      ))}
    </Group>
  );
};

export { RadioGroup, type RadioGroupProps };
