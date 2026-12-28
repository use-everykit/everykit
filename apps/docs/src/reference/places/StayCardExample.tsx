import { type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { StayCard, useTheme, useToast } from '@everykit/ui';

const Hills: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">
      <Circle cx={300} cy={45} r={20} fill={colors.accent} />
      <Path d="M-400 150 V95 L60 40 L190 105 L280 70 L800 140 V150 Z" fill={colors.primary} />
    </Svg>
  );
};

const StayCardExample: FC = () => {
  const showToast = useToast();

  return (
    <StayCard
      name="Gasthof Steinbach"
      detail="Room 7, two single beds"
      picture={<Hills />}
      from="2027-07-02"
      until="2027-07-05"
      arriveFrom="14:00"
      leaveBy="10:30"
      doorCode="6619"
      onDirections={() => showToast('Opens the map')}
    />
  );
};

export { StayCardExample };
