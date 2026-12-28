import { useState, type FC } from 'react';

import { Button, useConfirm } from '@everykit/ui';

const UseConfirmExample: FC = () => {
  const confirm = useConfirm();
  const [isDeleted, setIsDeleted] = useState<boolean>(false);

  const deleteRoute = async (): Promise<void> => {
    const isSure = await confirm({
      title: 'Delete "River path"?',
      message: 'The route and its 14 photos are gone for good.',
      action: 'Delete',
      danger: true,
    });
    if (isSure) setIsDeleted(true);
  };

  return isDeleted ? (
    <Button variant="secondary" onPress={() => setIsDeleted(false)}>
      Deleted. Start again
    </Button>
  ) : (
    <Button variant="danger" icon="trash" onPress={() => void deleteRoute()}>
      Delete route
    </Button>
  );
};

export { UseConfirmExample };
