import { type FC } from 'react';

import { Button } from '../actions';
import { Group } from '../base';
import { useLabels } from '../theme';
import { Sheet, type SheetProps } from './Sheet';

interface FilterSheetProps extends Pick<SheetProps, 'open' | 'onClose' | 'title' | 'children'> {
  /** Says what is left, such as "Show 12 flats". */
  readonly submitLabel: string;
  /** When nothing fits. */
  readonly disabled?: boolean;
  readonly onSubmit: () => void;
  readonly onClear: () => void;
}

/** Each filter is a `FilterSection`, or a control that shows its own label. */
const FilterSheet: FC<FilterSheetProps> = ({
  submitLabel,
  disabled = false,
  onSubmit,
  onClear,
  ...sheetProps
}) => {
  const labels = useLabels();

  return (
    <Sheet
      {...sheetProps}
      footer={
        <Group>
          <Button disabled={disabled} aria-live="polite" onPress={onSubmit}>
            {submitLabel}
          </Button>
          <Button variant="secondary" onPress={onClear}>
            {labels.clearAll}
          </Button>
        </Group>
      }
    />
  );
};

export { FilterSheet, type FilterSheetProps };
