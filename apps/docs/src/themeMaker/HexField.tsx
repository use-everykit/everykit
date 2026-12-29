import { useState, type FC } from 'react';

import { TextField } from '@everykit/ui';

interface HexFieldProps {
  readonly value: string;
  readonly onChange: (color: string) => void;
}

const HEX: RegExp = /^#[\da-f]{6}$/i;

/** Keeps what is typed until it is a whole color. */
const HexField: FC<HexFieldProps> = ({ value, onChange }) => {
  const [typed, setTyped] = useState<string>();

  const type = (text: string): void => {
    const color = text.trim().toLowerCase();
    setTyped(HEX.test(color) ? undefined : text);
    if (HEX.test(color)) onChange(color);
  };

  return (
    <TextField
      label="Hex"
      value={typed ?? value}
      onChange={type}
      onBlur={() => setTyped(undefined)}
      autoCapitalize="none"
      autoCorrect={false}
      hint="Six digits, such as #1f3fbf"
    />
  );
};

export { HexField, type HexFieldProps };
