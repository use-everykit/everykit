import { useState, type FC } from 'react';

import { CodeField, useToast } from '@everykit/ui';

const SENT_CODE: string = '482913';

const CodeFieldExample: FC = () => {
  const showToast = useToast();
  const [code, setCode] = useState<string>('482');
  const isWrong = code.length === SENT_CODE.length && code !== SENT_CODE;

  return (
    <CodeField
      label="Code from the text message"
      value={code}
      onChange={setCode}
      onComplete={(typed) => {
        if (typed === SENT_CODE) showToast('Number confirmed', { icon: 'check' });
      }}
      error={isWrong ? 'That is not the code we sent.' : undefined}
      hint="The right one is 482913."
    />
  );
};

export { CodeFieldExample };
