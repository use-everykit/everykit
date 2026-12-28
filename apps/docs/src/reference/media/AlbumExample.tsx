import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Album, Icon, useTheme, useToast, type IconName } from '@everykit/ui';

interface SketchProps {
  readonly icon?: IconName;
  readonly isWarm?: boolean;
}

/** Stands in for a photo. */
const Sketch: FC<SketchProps> = ({ icon, isWarm = false }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.sketch, isWarm && { backgroundColor: colors.accent }]}>
      {icon !== undefined && <Icon name={icon} size={36} color={isWarm ? 'onAccent' : 'onTint'} />}
    </View>
  );
};

const PHOTOS = [
  { id: 'tent', label: 'Our tent at the lake', picture: <Sketch icon="tent" isWarm /> },
  { id: 'hill', label: 'The view from the pass', picture: <Sketch icon="mountain" /> },
  { id: 'boat', label: 'The boat across the lake', picture: <Sketch icon="ferry" /> },
  { id: 'fire', label: 'Dinner on the fire', picture: <Sketch icon="flame" isWarm /> },
  { id: 'fog', label: 'Fog on the last day', picture: <Sketch /> },
] as const;

const AlbumExample: FC = () => {
  const showToast = useToast();

  return (
    <Album
      title="Lake Bohinj"
      photos={PHOTOS}
      count={38}
      onPressPhoto={(id) => showToast(PHOTOS.find((photo) => photo.id === id)?.label ?? id)}
    />
  );
};

const styles = StyleSheet.create({
  sketch: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export { AlbumExample };
