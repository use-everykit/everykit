import { type FC } from 'react';

import { Group, ListEnd, ListItem, useToast } from '@everykit/ui';

const ListEndExample: FC = () => {
  const showToast = useToast();

  return (
    <>
      <Group>
        <ListItem title="Water bill for November" detail="Paid on December 2" />
        <ListItem title="Water bill for October" detail="Paid on November 4" />
      </Group>
      <ListEnd
        title="That is everything"
        text="Bills older than two years are in the archive."
        onBackToTop={() => showToast('Scroll your list to the top here')}
      />
    </>
  );
};

export { ListEndExample };
