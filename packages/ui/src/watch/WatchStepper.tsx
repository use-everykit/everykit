import { type FC } from 'react';

import { shareOf } from '../choices';
import { AmountDial } from './AmountDial';
import { BarePage, type WholeScreenProps } from './BarePage';
import { EdgeGauge } from './EdgeGauge';

interface WatchStepperProps extends WholeScreenProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  /** Below the amount, such as what is usual. */
  readonly detail?: string;
  /** Adds the unit, as in "18 km". */
  readonly format?: (value: number) => string;
}

/** One amount on the whole screen, changed with the crown or with two buttons. */
const WatchStepper: FC<WatchStepperProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  detail,
  format,
  onBack,
  round,
}) => {
  const scale = { min, max, step };

  return (
    <BarePage
      onBack={onBack}
      round={round}
      edge={<EdgeGauge share={shareOf(value, scale)} round={round} />}
    >
      <AmountDial
        label={label}
        value={value}
        onChange={onChange}
        scale={scale}
        detail={detail}
        format={format}
      />
    </BarePage>
  );
};

export { WatchStepper, type WatchStepperProps };
