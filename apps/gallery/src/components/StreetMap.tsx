import { type FC } from 'react';
import { Circle, Path } from 'react-native-svg';

import { useTheme } from '@everykit/ui';

import { Drawing } from './Drawing';

/** A few streets with a pin, where an app would show a map. */
const StreetMap: FC = () => {
  const { colors } = useTheme();

  return (
    <Drawing width={393} height={180} background={colors.surface}>
      <Path
        d="M18 36h118v66H18zM450 134h84v46h-84zM700 24h130v78h-130zM-330 134h170v46h-170zM-540 20h110v82h-110z"
        fill={colors.goodTint}
      />
      <Path
        d="M-810 118h2020M-690-10v200M-556-10v200M-416-10v200M-146-10v200M4-10v200M154-10v200M284-10v200M436-10v200M548-10v200M686-10v200M844-10v200M990-10v200"
        fill="none"
        stroke={colors.canvas}
        strokeWidth={13}
      />
      <Path
        d="M219 116c-20-22-27-32-27-44a27 27 0 0 1 54 0c0 12-7 22-27 44Z"
        fill={colors.primary}
        stroke={colors.canvas}
        strokeWidth={3}
      />
      <Circle cx={219} cy={72} r={10} fill={colors.surface} />
    </Drawing>
  );
};

export { StreetMap };
