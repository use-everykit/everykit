import { type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { PhotoGrid, useTheme, useToast, type Photo } from '@everykit/ui';

interface HillsProps {
  readonly sun: number;
}

const Hills: FC<HillsProps> = ({ sun }) => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">
      <Circle cx={sun} cy={48} r={18} fill={colors.accent} />
      <Path d="M-100 110 70 50l70 60 60-30 100 40v90h-400z" fill={colors.primary} />
    </Svg>
  );
};

const PHOTOS: readonly Photo[] = [
  { id: 'dawn', label: 'The hills at dawn', picture: <Hills sun={62} /> },
  { id: 'noon', label: 'The hills at noon', picture: <Hills sun={100} /> },
  { id: 'dusk', label: 'The hills at dusk', picture: <Hills sun={140} /> },
  { id: 'camp', label: 'Our tent', picture: <Hills sun={120} /> },
  { id: 'fire', label: 'The campfire', picture: <Hills sun={80} /> },
];

const PhotoGridExample: FC = () => {
  const showToast = useToast();

  return (
    <PhotoGrid
      photos={PHOTOS}
      onPressPhoto={(id) => showToast(PHOTOS.find((photo) => photo.id === id)?.label ?? '')}
    />
  );
};

export { PhotoGridExample };
