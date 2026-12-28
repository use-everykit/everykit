import { type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { ParcelMap, useTheme, useToast } from '@everykit/ui';

const Streets: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
      <Path
        d="M-400 60 H800 M-400 150 H800 M80 0 V210 M230 0 V210 M340 0 V210"
        stroke={colors.canvas}
        strokeWidth={14}
      />
      <Path d="M80 60 H230 V150 H340" stroke={colors.primary} strokeWidth={6} fill="none" />
      <Circle cx={230} cy={105} r={12} fill={colors.primary} />
      <Circle cx={340} cy={150} r={9} fill={colors.accent} />
    </Svg>
  );
};

const ParcelMapExample: FC = () => {
  const showToast = useToast();

  return (
    <ParcelMap
      map={<Streets />}
      title="Arrives around 11:40"
      detail="Three stops before yours"
      step={3}
      stepCount={4}
      stepName="out for delivery"
      courier={{ name: 'Goran Petek', detail: 'Cargo bike, 9 parcels' }}
      onCall={() => showToast('Calls Goran')}
    />
  );
};

export { ParcelMapExample };
