import { useState, type FC } from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

import { TaggedPhoto, useTheme, type PhotoTag } from '@everykit/ui';

const TAGS: readonly PhotoTag[] = [
  { id: 'lamp', x: 0.25, y: 0.27, title: 'Paper lamp', detail: '$45, in stock' },
  { id: 'sofa', x: 0.64, y: 0.69, title: 'Two-seat sofa', detail: '$690, delivered in 3 weeks' },
];

const Room: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 300">
      <Path d="M64 100h72L120 56H80zM97 100h6v150h-6z" fill={colors.accent} />
      <Rect x={160} y={140} width={190} height={70} rx={14} fill={colors.line} />
      <Rect x={146} y={176} width={218} height={62} rx={14} fill={colors.primary} />
      <Rect y={250} width={400} height={50} fill={colors.surface} />
    </Svg>
  );
};

const TaggedPhotoExample: FC = () => {
  const [tag, setTag] = useState<string>('sofa');

  return (
    <TaggedPhoto
      label="Living room with a lamp and a sofa"
      picture={<Room />}
      tags={TAGS}
      value={tag}
      onChange={setTag}
    />
  );
};

export { TaggedPhotoExample };
