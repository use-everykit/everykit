import { type FC } from 'react';

import { CodeBlock, useToast } from '@everykit/ui';

interface CodeProps {
  /** The name of the file, or what the code does. */
  readonly title: string;
  readonly children: string;
}

const Code: FC<CodeProps> = ({ title, children }) => {
  const showToast = useToast();
  const code = children.trim();

  const copy = async (): Promise<void> => {
    await navigator.clipboard.writeText(code);
    showToast('Code copied');
  };

  return <CodeBlock title={title} code={code} onCopy={() => void copy()} />;
};

export { Code };
