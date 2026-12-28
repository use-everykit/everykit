import { type FC } from 'react';

import { ErrorView, useToast } from '@everykit/ui';

const ErrorViewExample: FC = () => {
  const showToast = useToast();

  return (
    <ErrorView
      title="Your invoices did not load"
      text="Try again in a moment. If it keeps happening, send us this code."
      code="INV-503"
      onCopyCode={() => showToast('Code copied')}
      onRetry={() => showToast('Loading your invoices')}
    />
  );
};

export { ErrorViewExample };
