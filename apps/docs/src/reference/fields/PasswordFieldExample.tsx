import { useState, type FC } from 'react';

import { PasswordField, passwordLevel, type PasswordRule } from '@everykit/ui';

const RULES: readonly PasswordRule[] = [
  { label: '12 characters or more', test: (password) => password.length >= 12 },
  { label: 'A number', test: (password) => /\d/.test(password) },
  { label: 'A symbol such as ! or ?', test: (password) => /[^\p{L}\d\s]/u.test(password) },
];

const PasswordFieldExample: FC = () => {
  const [password, setPassword] = useState<string>('teapot42');

  return (
    <PasswordField
      label="New password"
      value={password}
      onChange={setPassword}
      rules={RULES}
      strength={passwordLevel(password)}
    />
  );
};

export { PasswordFieldExample };
