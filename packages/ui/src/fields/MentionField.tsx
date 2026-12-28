import { memo, useState, type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { plainText, Text, useStableHandler } from '../base';
import { Field } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { Highlight } from './Highlight';
import { insertMention, mentionBefore } from './mention';
import { ResultRow } from './ResultRow';

interface MentionPerson {
  readonly id: string;
  readonly name: string;
  readonly detail?: string;
  /** Before the name, such as a small avatar. */
  readonly leading?: ReactNode;
}

interface MentionFieldProps extends InputProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly people: readonly MentionPerson[];
  readonly lines?: number;
}

interface Selection {
  readonly start: number;
  readonly end: number;
}

interface PersonRowProps extends Omit<MentionPerson, 'id'> {
  readonly typed: string;
  readonly onPick: (name: string) => void;
}

const MAX_SHOWN: number = 4;

const PersonRow: FC<PersonRowProps> = ({ name, detail, leading, typed, onPick }) => (
  <ResultRow
    label={detail === undefined ? name : `${name}, ${detail}`}
    onPress={() => onPick(name)}
  >
    {leading}
    <Highlight match={typed} style={styles.name}>
      {name}
    </Highlight>
    {detail !== undefined && (
      <Text variant="small" color="muted" style={styles.detail}>
        {detail}
      </Text>
    )}
  </ResultRow>
);

const MemoPersonRow = memo(PersonRow);

/** Offers people once someone types an at sign. */
const MentionField: FC<MentionFieldProps> = ({
  label,
  value,
  onChange,
  people,
  lines = 2,
  ...inputProps
}) => {
  const [caret, setCaret] = useState<number>(value.length);
  const [forced, setForced] = useState<Selection>();
  const typed = mentionBefore(value, caret);
  const found =
    typed === undefined
      ? []
      : people
          .filter(({ name }) =>
            plainText(name)
              .split(/\s+/)
              .some((word) => word.startsWith(plainText(typed))),
          )
          .slice(0, MAX_SHOWN);

  const pick = useStableHandler((name: string): void => {
    const next = insertMention(value, caret, name);
    onChange(next.text);
    setCaret(next.caret);
    setForced({ start: next.caret, end: next.caret });
  });

  return (
    <Field label={label}>
      <FieldBox
        {...inputProps}
        label={label}
        value={value}
        onChange={(text) => {
          // The new caret arrives in an event of its own, after this one on some platforms.
          setCaret(Math.max(0, caret + text.length - value.length));
          setForced(undefined);
          onChange(text);
        }}
        lines={lines}
        {...(forced !== undefined && { selection: forced })}
        onSelectionChange={({ nativeEvent }) => {
          setCaret(nativeEvent.selection.end);
          setForced(undefined);
        }}
      />
      {found.map(({ id, ...person }) => (
        <MemoPersonRow key={id} {...person} typed={typed ?? ''} onPick={pick} />
      ))}
    </Field>
  );
};

const styles = StyleSheet.create({
  name: { flexGrow: 1, flexShrink: 1, flexBasis: 84 },
  detail: { flexShrink: 1 },
});

export { MentionField, type MentionFieldProps, type MentionPerson };
