import { type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { PlaceCard, useTheme, useToast } from '@everykit/ui';

const StreetMap: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
      <Path
        d="M-200 60 600 20M-200 140l800-30M120-20l30 220M280-20l-20 220"
        stroke={colors.line}
        strokeWidth={10}
      />
      <Circle cx={200} cy={84} r={14} fill={colors.primary} />
      <Circle cx={200} cy={84} r={5} fill={colors.onPrimary} />
    </Svg>
  );
};

const PlaceCardExample: FC = () => {
  const showToast = useToast();

  return (
    <PlaceCard
      name="Harbor Bikes"
      detail="350 m, open until 19:00"
      map={<StreetMap />}
      onDirections={() => showToast('Opens the maps app')}
    />
  );
};

export { PlaceCardExample };
