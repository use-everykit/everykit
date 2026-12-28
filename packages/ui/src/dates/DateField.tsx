import { useState, type FC } from 'react';

import { formatDay } from '../base';
import { Sheet } from '../overlays';
import { useLabels, useLocale } from '../theme';
import { Calendar, type CalendarOptions } from './Calendar';
import { PressField, type PickerFieldProps } from './PressField';

interface DateFieldProps extends PickerFieldProps, CalendarOptions {
  /** An ISO day such as `2027-01-14`. */
  readonly value: string | undefined;
  readonly onChange: (day: string) => void;
  readonly placeholder?: string;
}

const DateField: FC<DateFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  hint,
  disabled = false,
  ...calendarOptions
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <PressField
      label={label}
      icon="calendar"
      text={
        value === undefined
          ? undefined
          : formatDay(value, locale, {
              weekday: 'short',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })
      }
      placeholder={placeholder ?? labels.chooseDay}
      error={error}
      hint={hint}
      disabled={disabled}
      onPress={() => setIsOpen(true)}
    >
      <Sheet open={isOpen} onClose={() => setIsOpen(false)} title={label}>
        <Calendar
          {...calendarOptions}
          value={value}
          onChange={(day) => {
            onChange(day);
            setIsOpen(false);
          }}
        />
      </Sheet>
    </PressField>
  );
};

export { DateField, type DateFieldProps };
