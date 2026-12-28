import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { Button } from '../actions';
import { formatDay, Group, Text, useRoom } from '../base';
import { Card, Picture } from '../content';
import { daysBetween, formatTime } from '../dates';
import { useFontScale, useLabels, useLocale, useTheme } from '../theme';

interface StayCardProps {
  readonly name: string;
  /** Such as "Room 12, sea side, for two". */
  readonly detail: string;
  /** Fills the box it is in. */
  readonly picture: ReactNode;
  readonly from: string;
  readonly until: string;
  /** The first time to arrive on the first day. */
  readonly arriveFrom: string;
  /** The last time to leave on the last day. */
  readonly leaveBy: string;
  /** Hidden until its button is pressed. */
  readonly doorCode?: string;
  readonly onDirections: () => void;
}

interface EndProps {
  readonly caption: string;
  readonly day: string;
  readonly isWide: boolean;
}

/** For text of the usual size. */
const STACK_BELOW: number = 270;
const BUTTONS_SIDE_BY_SIDE: number = 290;
const NIGHTS_WIDTH: number = 74;

const End: FC<EndProps> = ({ caption, day, isWide }) => {
  const locale = useLocale();

  return (
    <Card style={[styles.text, isWide && styles.wide]}>
      <Text variant="small" color="muted">
        {caption}
      </Text>
      <Text weight="semibold">
        {formatDay(day, locale, { weekday: 'short', day: 'numeric', month: 'short' })}
      </Text>
    </Card>
  );
};

const StayCard: FC<StayCardProps> = ({
  name,
  detail,
  picture,
  from,
  until,
  arriveFrom,
  leaveBy,
  doorCode,
  onDirections,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const fontScale = useFontScale();
  const { room, onLayout } = useRoom();
  const [isCodeShown, setIsCodeShown] = useState<boolean>(false);
  const isWide = room >= STACK_BELOW;

  return (
    <Group onLayout={onLayout}>
      <Picture height={150}>{picture}</Picture>
      <Card style={styles.text}>
        <Text variant="heading">{name}</Text>
        <Text>{detail}</Text>
      </Card>
      <Group direction={isWide ? 'row' : 'column'}>
        <End
          caption={labels.arriveFrom(formatTime(arriveFrom, locale))}
          day={from}
          isWide={isWide}
        />
        <Card
          style={[
            styles.text,
            isWide && [styles.nights, { width: NIGHTS_WIDTH * fontScale }],
            { backgroundColor: colors.primary },
          ]}
        >
          <Text weight="semibold" color="onPrimary" style={styles.centered}>
            {labels.nights(daysBetween(from, until))}
          </Text>
        </Card>
        <End caption={labels.leaveBy(formatTime(leaveBy, locale))} day={until} isWide={isWide} />
      </Group>
      <Group direction={room >= BUTTONS_SIDE_BY_SIDE ? 'row' : 'column'} equal>
        {doorCode !== undefined && (
          <Button
            variant="secondary"
            icon="key"
            aria-expanded={isCodeShown}
            onPress={() => setIsCodeShown(!isCodeShown)}
          >
            {isCodeShown ? labels.codeIs(doorCode) : labels.doorCode}
          </Button>
        )}
        <Button variant="secondary" icon="turn-right" onPress={onDirections}>
          {labels.directions}
        </Button>
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  text: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  wide: { flex: 1 },
  nights: { justifyContent: 'center', paddingHorizontal: 8 },
  centered: { textAlign: 'center' },
});

export { StayCard, type StayCardProps };
