import { useState, type FC } from 'react';

import { UsernameField } from '@everykit/ui';

const TAKEN: ReadonlySet<string> = new Set<string>(['ines', 'ines.b', 'tiago']);

const UsernameFieldExample: FC = () => {
  const [name, setName] = useState<string>('ines');
  const isLongEnough = name.length >= 3;

  return (
    <UsernameField
      label="Username"
      value={name}
      onChange={setName}
      status={isLongEnough ? (TAKEN.has(name) ? 'taken' : 'free') : undefined}
      suggestions={[`${name}.bakes`, `${name}_porto`, `hey.${name}`]}
      hint="At least three characters"
    />
  );
};

export { UsernameFieldExample };
