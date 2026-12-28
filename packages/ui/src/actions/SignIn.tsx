import { type ReactElement } from 'react';

import { Group, type IconOption } from '../base';
import { Button } from './Button';

interface SignInProps<Method extends string> {
  /** Read aloud before the buttons, such as "Ways to sign in". */
  readonly label: string;
  /** The most used one first, such as "Continue with email". */
  readonly methods: readonly IconOption<Method>[];
  readonly onPick: (method: Method) => void;
  /** The one that is under way. The others wait for it. */
  readonly busy?: Method | undefined;
}

const SignIn = <Method extends string>({
  label,
  methods,
  onPick,
  busy,
}: SignInProps<Method>): ReactElement => {
  return (
    <Group role="group" aria-label={label}>
      {methods.map((method) => (
        <Button
          key={method.value}
          variant="outline"
          icon={method.icon}
          busy={method.value === busy}
          disabled={busy !== undefined}
          onPress={() => onPick(method.value)}
        >
          {method.label}
        </Button>
      ))}
    </Group>
  );
};

export { SignIn, type SignInProps };
