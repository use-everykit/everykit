import { type FC } from 'react';
import Svg, { Path } from 'react-native-svg';

import { PropertyCard, useTheme, useToast } from '@everykit/ui';

const House: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax meet">
      <Path d="M130 190 V90 L200 40 L270 90 V190 Z" fill={colors.surface} />
      <Path d="M115 100 L200 38 L285 100" stroke={colors.primary} strokeWidth={12} fill="none" />
      <Path
        d="M184 190 V140 H216 V190 Z M150 105 H176 V130 H150 Z M224 105 H250 V130 H224 Z"
        fill={colors.primary}
      />
    </Svg>
  );
};

const PropertyCardExample: FC = () => {
  const showToast = useToast();

  return (
    <PropertyCard
      picture={<House />}
      price={1280}
      currency="EUR"
      period="a month"
      detail="Terraced house in Ghent, free from August"
      facts={[
        { icon: 'bed', text: '3 rooms' },
        { icon: 'shower', text: '1 bath' },
        { icon: 'expand', text: '92 m²' },
      ]}
      onPress={() => showToast('Opens the listing')}
    />
  );
};

export { PropertyCardExample };
