import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { LightImage } from '@everykit/ui';

/** A few pixels that stand in for a large photo. */
const SUNSET: string =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAIAAAA7ljmRAAAAJUlEQVR42mP4dW0pHDF8WZT4PD8QSL48ksWg5haslZIHJOXMnQDr/RSSAgbwHgAAAABJRU5ErkJggg==';

const LightImageExample: FC = () => (
  <LightImage
    source={{ uri: SUNSET }}
    label="Sunset over the salt pans"
    bytes={3_400_000}
    waits
    style={styles.photo}
  />
);

const styles = StyleSheet.create({
  photo: { height: 220 },
});

export { LightImageExample };
