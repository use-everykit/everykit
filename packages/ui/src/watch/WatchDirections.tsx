import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime } from '../dates';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { DialNumber } from './DialNumber';
import { WatchText } from './WatchText';

interface WatchDirectionsProps extends WholeScreenProps {
  /** The turn, such as `turn-left`. */
  readonly icon: IconName;
  /** Up to the turn, with its unit, such as "400 m". */
  readonly distance: string;
  /** Such as "Left into Mill Road". Read aloud when it changes. */
  readonly text: string;
  /** Such as `18:20`. */
  readonly arrival?: string;
}

const Turn: FC<Pick<WatchDirectionsProps, 'icon'>> = ({ icon }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.turn, { backgroundColor: colors.primary }]}>
      <Icon name={icon} size={34} color="onPrimary" />
    </View>
  );
};

/** The next turn, large enough to read while walking or cycling. */
const WatchDirections: FC<WatchDirectionsProps> = ({
  icon,
  distance,
  text,
  arrival,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const locale = useLocale();

  return (
    <BarePage onBack={onBack} round={round} style={styles.page}>
      <Turn icon={icon} />
      <DialNumber role="none">{distance}</DialNumber>
      <WatchText aria-live="polite" weight="semibold" style={styles.text}>
        {text}
      </WatchText>
      {arrival !== undefined && (
        <WatchText variant="small" color="muted" style={styles.arrival}>
          {labels.thereAt(formatTime(arrival, locale))}
        </WatchText>
      )}
    </BarePage>
  );
};

const styles = StyleSheet.create({
  // Keeps the last line out of the narrow end when large text makes the page scroll.
  page: { paddingBottom: 24 },
  turn: {
    minWidth: 50,
    minHeight: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { marginHorizontal: 8, textAlign: 'center' },
  arrival: { marginTop: 4, textAlign: 'center' },
});

export { WatchDirections, type WatchDirectionsProps };
