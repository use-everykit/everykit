import { type FC } from 'react';
import Svg, { Path } from 'react-native-svg';

import { LinkPreview, useTheme, useToast } from '@everykit/ui';

const Tower: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice">
      <Path d="M0 120h560v30H0z" fill={colors.line} />
      <Path d="M268 40h24l8 82h-40zM264 28h32v12h-32z" fill={colors.primary} />
      <Path d="M296 34 560-10v88z" fill={colors.accent} />
    </Svg>
  );
};

const LinkPreviewExample: FC = () => {
  const showToast = useToast();

  return (
    <LinkPreview
      url="https://www.example.com/lighthouses/north-cape"
      title="Sleeping in a lighthouse"
      detail="Six towers on the coast that rent out the keeper's room"
      picture={<Tower />}
      // Linking.openURL from React Native opens the address.
      onPress={() => showToast('Opens the page')}
    />
  );
};

export { LinkPreviewExample };
