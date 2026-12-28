import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime } from '../dates';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale } from '../theme';
import { WatchButton } from './WatchButton';
import { WatchList } from './WatchList';
import { WatchText } from './WatchText';

interface WatchMedicineProps {
  readonly icon?: IconName;
  /** Such as "Half a white one". */
  readonly title: string;
  readonly detail?: string;
  /** When to take it, such as 13:00. */
  readonly time: string;
  readonly onTaken: () => void;
  /** In how many minutes to ask again. */
  readonly later?: number;
  readonly onLater: () => void;
}

/** Asks whether a medicine is taken. Goes inside a `WatchScreen`. */
const WatchMedicine: FC<WatchMedicineProps> = ({
  icon = 'pill',
  title,
  detail,
  time,
  onTaken,
  later = 10,
  onLater,
}) => {
  const labels = useLabels();
  const locale = useLocale();

  return (
    <>
      <View style={styles.dose}>
        <View style={styles.time}>
          <Icon name={icon} size={20} color="primary" />
          <WatchText variant="small" weight="semibold" color="primary">
            {formatTime(time, locale)}
          </WatchText>
        </View>
        <WatchText variant="title" style={styles.centered}>
          {title}
        </WatchText>
        {detail !== undefined && (
          <WatchText variant="small" color="muted" style={styles.centered}>
            {detail}
          </WatchText>
        )}
      </View>
      <WatchList>
        <WatchButton onPress={onTaken}>{labels.doseTaken}</WatchButton>
        <WatchButton variant="secondary" onPress={onLater}>
          {labels.inMinutes(later)}
        </WatchButton>
      </WatchList>
    </>
  );
};

const styles = StyleSheet.create({
  dose: { alignItems: 'center', gap: 2, paddingHorizontal: 8 },
  time: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  centered: { textAlign: 'center' },
});

export { WatchMedicine, type WatchMedicineProps };
