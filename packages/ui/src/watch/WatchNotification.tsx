import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime } from '../dates';
import { Icon, type IconName } from '../icons';
import { useLocale } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { WatchButton } from './WatchButton';
import { WatchList } from './WatchList';
import { edgeAt, useWatchShape, watchRoom } from './watchShape';
import { WatchText } from './WatchText';

interface WatchAction {
  readonly label: string;
  readonly icon?: IconName;
  readonly onPress: () => void;
}

interface WatchNotificationProps extends WholeScreenProps {
  readonly icon: IconName;
  /** When it came in, such as `13:00`. */
  readonly time: string;
  readonly title: string;
  readonly detail?: string;
  /** Answers that take one press. The first one is the likeliest. */
  readonly actions: readonly WatchAction[];
}

const TOP: number = 12;
/** Where the title starts, below the icon. */
const TITLE_TOP: number = 38;

/** Something that wants an answer, on the whole screen. */
const WatchNotification: FC<WatchNotificationProps> = ({
  icon,
  time,
  title,
  detail,
  actions,
  onBack,
  round,
}) => {
  const locale = useLocale();
  const shape = useWatchShape(round);
  const { side, end } = watchRoom(shape);
  const inset = shape.isRound ? edgeAt(shape.width, TITLE_TOP) - side : 0;

  return (
    <BarePage
      onBack={onBack}
      round={round}
      style={[styles.page, { paddingTop: TOP, paddingBottom: end }]}
    >
      <View style={styles.top}>
        <Icon name={icon} size={20} color="primary" />
        <WatchText variant="small" weight="semibold" color="primary">
          {formatTime(time, locale)}
        </WatchText>
      </View>
      <View style={{ marginHorizontal: inset }}>
        <WatchText variant="title" role="heading" style={styles.text}>
          {title}
        </WatchText>
        {detail !== undefined && (
          <WatchText color="muted" style={styles.text}>
            {detail}
          </WatchText>
        )}
      </View>
      <WatchList>
        {actions.map(({ label, icon: actionIcon, onPress }, index) => (
          <WatchButton
            key={label}
            variant={index === 0 ? 'primary' : 'secondary'}
            {...(actionIcon !== undefined && { icon: actionIcon })}
            onPress={onPress}
          >
            {label}
          </WatchButton>
        ))}
      </WatchList>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  page: { alignItems: 'stretch', gap: 8 },
  top: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  text: { textAlign: 'center' },
});

export { WatchNotification, type WatchAction, type WatchNotificationProps };
