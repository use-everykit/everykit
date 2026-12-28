import { type FC } from 'react';

import { CodeBlock, useToast } from '@everykit/ui';

const CODE: string = `const toFahrenheit = (celsius: number): number => {
  const degrees = celsius * 1.8 + 32;
  return Math.round(degrees);
};`;

const CodeBlockExample: FC = () => {
  const showToast = useToast();

  return (
    <CodeBlock
      title="temperature.ts"
      code={CODE}
      highlightLines={[2]}
      // Put the text on the clipboard here, for example with expo-clipboard.
      onCopy={() => showToast('Copied', { icon: 'copy' })}
    />
  );
};

export { CodeBlockExample };
