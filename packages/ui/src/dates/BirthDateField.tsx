import { useRef, useState, type FC } from 'react';
import { StyleSheet, type TextInputInstance } from 'react-native';

import { formatDay, Group, localizeDigits, Notice, useRoom } from '../base';
import { Field, FieldBox, onlyDigits } from '../fields';
import { useLabels, useLocale } from '../theme';
import { digitsOf, EMPTY_DRAFT, isComplete, readDraft, toDraft, type DateDraft } from './birthDate';
import { useToday } from './clock';
import { yearsBetween } from './day';
import { datePartOrder, type DatePart } from './format';

interface BirthDateFieldProps {
  readonly label: string;
  /** An ISO day such as `1992-02-29`. */
  readonly value: string | undefined;
  /** Gets every day that exists, also one that is not old enough. Undefined while typing. */
  readonly onChange: (day: string | undefined) => void;
  /** Younger people see that they have to be older. */
  readonly minAge?: number;
  readonly today?: string;
}

const AUTO_COMPLETE = {
  day: 'birthdate-day',
  month: 'birthdate-month',
  year: 'birthdate-year',
} as const;

const MIN_PART: number = 78;

const BirthDateField: FC<BirthDateFieldProps> = ({
  label,
  value,
  onChange,
  minAge = 0,
  today: givenToday,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const today = useToday(givenToday);
  const { room, onLayout } = useRoom();
  const inputs = useRef<Partial<Record<DatePart, TextInputInstance | null>>>({});
  const [typed, setTyped] = useState<DateDraft>(toDraft(value));

  const isOwnValue = value === readDraft(typed);
  const draft = isOwnValue ? typed : value === undefined ? EMPTY_DRAFT : toDraft(value);
  const order = datePartOrder(locale);

  const type = (part: DatePart, digits: string): void => {
    const next = { ...draft, [part]: digits };
    setTyped(next);
    onChange(readDraft(next));
    const isFull = digits.length === digitsOf(part) && digits.length > draft[part].length;
    const following = order[order.indexOf(part) + 1];
    if (isFull && following !== undefined) inputs.current[following]?.focus();
  };

  const errorOf = (age: number): string | undefined => {
    if (age < 0) return labels.dayToCome;
    return age < minAge ? labels.atLeastAge(minAge) : undefined;
  };

  const isBeside = room >= order.length * MIN_PART;
  const day = readDraft(draft);
  const age = day === undefined || today === undefined ? undefined : yearsBetween(day, today);
  const noSuchDay = day === undefined && isComplete(draft) ? labels.noSuchDay : undefined;
  const error = age === undefined ? noSuchDay : errorOf(age);

  return (
    <Field label={label} error={error}>
      <Group
        direction={isBeside ? 'row' : 'column'}
        role="group"
        aria-label={label}
        onLayout={onLayout}
      >
        {order.map((part) => (
          <FieldBox
            key={part}
            ref={(input) => {
              inputs.current[part] = input;
            }}
            label={labels[part]}
            hasCaption
            value={localizeDigits(draft[part], locale)}
            maxLength={digitsOf(part)}
            inputMode="numeric"
            selectTextOnFocus
            isWrong={error !== undefined}
            autoComplete={AUTO_COMPLETE[part]}
            onChange={(text) => type(part, onlyDigits(text).slice(0, digitsOf(part)))}
            style={isBeside && [styles.part, part === 'year' && styles.year]}
          />
        ))}
      </Group>
      {error === undefined && day !== undefined && age !== undefined && (
        <Notice icon="cake">
          {labels.joined([
            formatDay(day, locale, { weekday: 'long', day: 'numeric', month: 'long' }),
            labels.ageInYears(age),
          ])}
        </Notice>
      )}
    </Field>
  );
};

const styles = StyleSheet.create({
  part: { flex: 1, minHeight: 66 },
  year: { flex: 1.5 },
});

export { BirthDateField, type BirthDateFieldProps };
