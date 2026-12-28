import { type FC } from 'react';

import { Group, Notice, useStableHandler } from '../base';
import { type IconName } from '../icons';
import { useLabels } from '../theme';
import { RemovableRow } from './RemovableRow';

interface OutboxItem {
  readonly id: string;
  readonly title: string;
  readonly detail?: string;
  readonly icon: IconName;
}

interface OutboxProps {
  readonly items: readonly OutboxItem[];
  readonly onRemove: (id: string) => void;
}

/** What was made without a connection and is not sent yet. */
const Outbox: FC<OutboxProps> = ({ items, onRemove }) => {
  const labels = useLabels();
  const remove = useStableHandler(onRemove);

  if (items.length === 0) {
    return (
      <Notice tone="good" icon="check">
        {labels.nothingWaiting}
      </Notice>
    );
  }

  return (
    <Group>
      <Notice tone="warn" icon="clock">
        {labels.waitingToSend(items.length)}
      </Notice>
      {items.map(({ id, title, detail, icon }) => (
        <RemovableRow
          key={id}
          id={id}
          icon={icon}
          title={title}
          detail={detail}
          action={labels.remove}
          actionLabel={labels.removeItem(title)}
          onPress={remove}
        />
      ))}
    </Group>
  );
};

export { Outbox, type OutboxItem, type OutboxProps };
