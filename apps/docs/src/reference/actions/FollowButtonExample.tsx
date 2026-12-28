import { useState, type FC } from 'react';

import { Avatar, FollowButton, Group, ListItem, type FollowState } from '@everykit/ui';

const FollowButtonExample: FC = () => {
  const [pottery, setPottery] = useState<FollowState>('following');
  const [hearsFromPottery, setHearsFromPottery] = useState<boolean>(true);
  const [ines, setInes] = useState<FollowState>('none');

  return (
    <Group>
      <ListItem
        title="Kiln Street Pottery"
        detail="New glazes every month"
        leading={<Avatar name="Kiln Street Pottery" size="small" />}
        trailing={
          <FollowButton
            name="Kiln Street Pottery"
            value={pottery}
            onChange={setPottery}
            notify={hearsFromPottery}
            onNotifyChange={setHearsFromPottery}
          />
        }
      />
      <ListItem
        title="Ines Varga"
        detail="Private account"
        leading={<Avatar name="Ines Varga" size="small" />}
        trailing={<FollowButton name="Ines Varga" needsApproval value={ines} onChange={setInes} />}
      />
    </Group>
  );
};

export { FollowButtonExample };
