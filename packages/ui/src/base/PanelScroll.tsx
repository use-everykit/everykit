import { useState, type FC } from 'react';
import { Platform } from 'react-native';

import { ScrollView, type ScrollViewProps } from './ScrollView';

/**
 * For the content of a dialog or a sheet. A remote stops at everything that scrolls, so on a TV
 * this only does while there is more than fits.
 */
const PanelScroll: FC<ScrollViewProps> = (props) => {
  const [room, setRoom] = useState<number>(0);
  const [needed, setNeeded] = useState<number>(0);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      scrollEnabled={!Platform.isTV || needed > Math.ceil(room)}
      onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.height)}
      onContentSizeChange={(_width, height) => setNeeded(Math.floor(height))}
      {...props}
    />
  );
};

export { PanelScroll };
