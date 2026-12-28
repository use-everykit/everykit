import { useState, type FC } from 'react';

import { Button, WhatIsNew } from '@everykit/ui';

const WhatIsNewExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isInvited, setIsInvited] = useState<boolean>(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setIsOpen(true)}>
        {isInvited ? 'Invitation sent' : 'What is new in 4.2'}
      </Button>
      <WhatIsNew
        open={isOpen}
        onClose={() => setIsOpen(false)}
        version="4.2"
        title="Share a garden"
        message="Invite your neighbors, and everyone sees what was watered today."
        changes={[
          { icon: 'thermometer', text: 'Frost warnings the evening before' },
          { icon: 'camera', text: 'Photos open twice as fast' },
        ]}
        action="Invite someone"
        onAction={() => setIsInvited(true)}
      />
    </>
  );
};

export { WhatIsNewExample };
