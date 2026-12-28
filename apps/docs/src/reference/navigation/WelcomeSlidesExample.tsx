import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Icon, useTheme, WelcomeSlides, type IconName, type Slide } from '@everykit/ui';

interface PictureProps {
  readonly icon: IconName;
}

const Picture: FC<PictureProps> = ({ icon }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.picture, { backgroundColor: colors.tint }]}>
      <Icon name={icon} size={72} />
    </View>
  );
};

const SLIDES: readonly Slide[] = [
  {
    title: 'Find a walk',
    text: 'Routes from twenty minutes to a whole day, all checked this year.',
    picture: <Picture icon="map" />,
  },
  {
    title: 'Works without a signal',
    text: 'Maps are saved on your phone before you leave.',
    picture: <Picture icon="mountain" />,
  },
  {
    title: 'Tell someone where you are',
    text: 'Share your route, and a friend sees when you are back.',
    picture: <Picture icon="users" />,
  },
];

const WelcomeSlidesExample: FC = () => {
  const [isDone, setIsDone] = useState<boolean>(false);

  return isDone ? (
    <Button variant="secondary" onPress={() => setIsDone(false)}>
      Show the slides again
    </Button>
  ) : (
    <WelcomeSlides
      slides={SLIDES}
      doneLabel="Start walking"
      onDone={() => setIsDone(true)}
      onSkip={() => setIsDone(true)}
    />
  );
};

const styles = StyleSheet.create({
  picture: { alignItems: 'center', justifyContent: 'center', height: 200 },
});

export { WelcomeSlidesExample };
