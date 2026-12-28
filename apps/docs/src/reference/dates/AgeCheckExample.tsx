import { useState, type FC } from 'react';

import { AgeCheck, Empty } from '@everykit/ui';

const AgeCheckExample: FC = () => {
  const [isOldEnough, setIsOldEnough] = useState<boolean | undefined>(undefined);

  if (isOldEnough !== undefined) {
    return (
      <Empty
        icon={isOldEnough ? 'check' : 'users'}
        title={isOldEnough ? 'You can open your own account' : 'Hand the phone to a parent'}
        action={{ label: 'Start over', onPress: () => setIsOldEnough(undefined) }}
      />
    );
  }

  return (
    <AgeCheck
      label="When were you born?"
      minAge={16}
      youngText="Under 16, a parent opens the account with you."
      youngAction="Ask a parent"
      hint="We do not store the date."
      onResult={setIsOldEnough}
      today="2027-01-14"
    />
  );
};

export { AgeCheckExample };
