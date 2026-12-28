import { type FC } from 'react';

import { TypeToConfirm, useToast } from '@everykit/ui';

const TypeToConfirmExample: FC = () => {
  const showToast = useToast();

  return (
    <TypeToConfirm
      title="Delete the project Lakehouse"
      text="This cannot be undone."
      consequences={[
        { text: '212 photos and 18 drawings are deleted' },
        { text: 'Five people lose access' },
        { text: 'Invoices stay in your account', isKept: true },
      ]}
      word="lakehouse"
      action="Delete the project"
      onConfirm={() => showToast('Lakehouse is deleted')}
    />
  );
};

export { TypeToConfirmExample };
