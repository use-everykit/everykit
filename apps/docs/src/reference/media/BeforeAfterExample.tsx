import { type FC } from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

import { BeforeAfter, useTheme } from '@everykit/ui';

interface FenceProps {
  readonly isPainted: boolean;
}

const Fence: FC<FenceProps> = ({ isPainted }) => {
  const { colors } = useTheme();
  const wood = isPainted ? colors.primary : colors.line;

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <Rect x={-400} width={1200} height={300} fill={isPainted ? colors.accent : colors.tint} />
      <Path
        d="M40 270V90l25-30 25 30v180zM115 270V90l25-30 25 30v180zM190 270V90l25-30 25 30v180zM265 270V90l25-30 25 30v180zM340 270V90l25-30 25 30v180z"
        fill={wood}
      />
      <Path d="M-400 130H800M-400 220H800" stroke={wood} strokeWidth={14} />
    </Svg>
  );
};

const BeforeAfterExample: FC = () => (
  <BeforeAfter before={<Fence isPainted={false} />} after={<Fence isPainted />} />
);

export { BeforeAfterExample };
