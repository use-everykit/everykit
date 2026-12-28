import { type FC } from 'react';

import { Button } from '../actions';
import { Sheet } from '../overlays';
import { useLabels } from '../theme';
import { TimeGrid, type TimeGridProps } from './TimeGrid';

interface TimeSheetProps extends TimeGridProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onDone?: () => void;
  readonly title: string;
}

const TimeSheet: FC<TimeSheetProps> = ({
  open,
  onClose,
  onDone = onClose,
  title,
  ...gridProps
}) => {
  const labels = useLabels();

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      footer={<Button onPress={onDone}>{labels.done}</Button>}
    >
      <TimeGrid {...gridProps} />
    </Sheet>
  );
};

export { TimeSheet, type TimeSheetProps };
