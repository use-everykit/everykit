import { type FC, type ReactNode } from 'react';

import { Icon, type IconName } from '../icons';
import { Field, type FieldMessages } from './Field';
import { FieldBox, type InputProps } from './FieldBox';

interface TextFieldProps extends InputProps, FieldMessages {
  readonly label: string;
  readonly value: string;
  readonly onChange?: (value: string) => void;
  readonly icon?: IconName;
  /** More than one makes the field taller and lets the text wrap. It grows with the text. */
  readonly lines?: number;
  readonly disabled?: boolean;
  /** After the text, such as an icon button or a unit. */
  readonly trailing?: ReactNode;
}

const TextField: FC<TextFieldProps> = ({ label, error, success, hint, trailing, ...boxProps }) => {
  const isGood = error === undefined && success !== undefined;

  return (
    <Field label={label} error={error} success={success} hint={hint}>
      <FieldBox
        {...boxProps}
        label={label}
        isWrong={error !== undefined}
        trailing={trailing ?? (isGood && <Icon name="check" color="good" />)}
      />
    </Field>
  );
};

export { TextField, type TextFieldProps };
