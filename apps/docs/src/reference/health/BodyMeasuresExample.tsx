import { useState, type FC } from 'react';

import { BodyMeasures, type BodySize, type UnitSystem } from '@everykit/ui';

const BodyMeasuresExample: FC = () => {
  const [units, setUnits] = useState<UnitSystem>('imperial');
  const [size, setSize] = useState<BodySize>({ kg: 74.5, cm: 178 });

  return <BodyMeasures units={units} onUnitsChange={setUnits} value={size} onChange={setSize} />;
};

export { BodyMeasuresExample };
