import { useState, type FC } from 'react';

import { CouponField, type Coupon } from '@everykit/ui';

const SPRING: Coupon = {
  code: 'SPRING15',
  title: '15% off',
  detail: 'All seeds and bulbs, until May 31',
};

const CouponFieldExample: FC = () => {
  const [applied, setApplied] = useState<Coupon | undefined>(SPRING);
  const [error, setError] = useState<string>();

  const apply = (code: string): void => {
    const isKnown = code === SPRING.code;
    setApplied(isKnown ? SPRING : undefined);
    setError(isKnown ? undefined : `We have no code ${code}. Try SPRING15.`);
  };

  return (
    <CouponField
      label="Discount code"
      applied={applied}
      onApply={apply}
      onRemove={() => setApplied(undefined)}
      error={error}
    />
  );
};

export { CouponFieldExample };
