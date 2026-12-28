import { type FC } from 'react';
import { G, Path } from 'react-native-svg';

import { useTheme } from '@everykit/ui';

import { Drawing } from './Drawing';

const ROWS: readonly number[] = [-942, -712, -482, -252, -22, 208, 438, 668, 898, 1128];

/** A street of houses in the colors of the theme, where an app would show a photo. */
const Town: FC = () => {
  const { colors } = useTheme();

  return (
    <Drawing width={400} height={300} background={colors.tint}>
      {ROWS.map((x) => (
        <G key={x} transform={`translate(${x} 76) scale(0.6)`}>
          <Path d="M22 110h78v130H22zM306 130h76v110h-76z" fill={colors.accent} />
          <Path d="M100 78h72v162h-72zM242 92h64v148h-64z" fill={colors.line} />
          <Path d="M172 122h70v118h-70z" fill={colors.surface} />
          <Path
            d="m14 112 47-42 47 42zM92 80l44-38 44 38zM164 124l43-34 43 34zM236 94l38-36 38 36zM298 132l46-38 46 38z"
            fill={colors.primary}
          />
          <Path
            d="M40 134h16v24H40zM68 134h16v24H68zM52 188h20v52H52zM116 106h14v22h-14zM142 106h14v22h-14zM116 148h14v22h-14zM142 148h14v22h-14zM188 146h14v22h-14zM214 146h14v22h-14zM200 196h18v44h-18zM256 116h14v22h-14zM280 116h14v22h-14zM256 160h14v22h-14zM322 154h16v24h-16zM352 154h16v24h-16zM336 198h20v42h-20z"
            fill={colors.primary}
          />
        </G>
      ))}
      <Path d="M-800 219h2000v81H-800z" fill={colors.primary} />
    </Drawing>
  );
};

export { Town };
