import { useState, type FC } from 'react';

import { useStableHandler } from '../base';
import { Field, type FieldMessages } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { RemovableTag } from './RemovableTag';

interface TagsFieldProps extends InputProps, FieldMessages {
  readonly label: string;
  readonly value: readonly string[];
  readonly onChange: (value: readonly string[]) => void;
}

/** Enter, a comma or leaving the field turns the text into a tag. */
const TagsField: FC<TagsFieldProps> = ({
  label,
  value,
  onChange,
  error,
  success,
  hint,
  onBlur,
  ...inputProps
}) => {
  const [draft, setDraft] = useState<string>('');

  const add = (text: string): void => {
    const names = text
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name !== '');
    const fresh = [...new Set(names)].filter((name) => !value.includes(name));
    if (fresh.length > 0) onChange([...value, ...fresh]);
    setDraft('');
  };

  const remove = useStableHandler((tag: string): void =>
    onChange(value.filter((name) => name !== tag)),
  );

  return (
    <Field label={label} error={error} success={success} hint={hint}>
      <FieldBox
        {...inputProps}
        label={label}
        value={draft}
        onChange={(text) => (text.includes(',') ? add(text) : setDraft(text))}
        returnKeyType="done"
        blurOnSubmit={false}
        onSubmitEditing={() => add(draft)}
        onBlur={(event) => {
          add(draft);
          onBlur?.(event);
        }}
        onKeyPress={({ nativeEvent }) => {
          if (nativeEvent.key === 'Backspace' && draft === '') onChange(value.slice(0, -1));
        }}
        isWrong={error !== undefined}
        tokens={value.map((tag) => (
          <RemovableTag key={tag} onRemove={remove}>
            {tag}
          </RemovableTag>
        ))}
      />
    </Field>
  );
};

export { TagsField, type TagsFieldProps };
