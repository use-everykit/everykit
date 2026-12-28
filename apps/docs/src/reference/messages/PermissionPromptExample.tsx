import { useState, type FC } from 'react';

import { Notice, PermissionPrompt } from '@everykit/ui';

const PermissionPromptExample: FC = () => {
  const [isAllowed, setIsAllowed] = useState<boolean | undefined>(undefined);

  if (isAllowed !== undefined) {
    return (
      <Notice icon={isAllowed ? 'bell' : 'clock'}>
        {isAllowed ? 'Now ask the system for the permission.' : 'Ask again after the next order.'}
      </Notice>
    );
  }

  return (
    <PermissionPrompt
      icon="truck"
      title="Know when the driver is close"
      text="We send one notification ten minutes before your parcel arrives, and nothing else."
      onAnswer={setIsAllowed}
    />
  );
};

export { PermissionPromptExample };
