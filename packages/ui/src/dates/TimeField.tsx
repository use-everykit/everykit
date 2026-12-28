import { useState, type FC } from 'react';

import { useLabels, useLocale } from '../theme';
import { formatTime } from './format';
import { PressField, type PickerFieldProps } from './PressField';
import { type TimeGridProps } from './TimeGrid';
import { TimeSheet } from './TimeSheet';

interface TimeFieldProps extends PickerFieldProps, Pick<TimeGridProps, 'step' | 'onChange'> {
  /** On the 24 hour clock, such as `14:20`. */
  readonly value: string | undefined;
  readonly placeholder?: string;
}

/** Where the sheet starts before a time has been picked. */
const NOON: string = '12:00';

const TimeField: FC<TimeFieldProps> = ({
  value,
  onChange,
  step = 5,
  placeholder,
  ...fieldProps
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <PressField
      {...fieldProps}
      icon="clock"
      text={value === undefined ? undefined : formatTime(value, locale)}
      placeholder={placeholder ?? labels.chooseTime}
      onPress={() => setIsOpen(true)}
    >
      <TimeSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onDone={() => {
          if (value === undefined) onChange(NOON);
          setIsOpen(false);
        }}
        title={fieldProps.label}
        value={value ?? NOON}
        step={step}
        onChange={onChange}
      />
    </PressField>
  );
};

export { TimeField, type TimeFieldProps };
