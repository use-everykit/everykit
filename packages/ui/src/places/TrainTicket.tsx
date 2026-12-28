import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatDay, Text, useRoom } from '../base';
import { type Fact } from '../content';
import { formatTime } from '../dates';
import { Icon } from '../icons';
import { useLabels, useLocale } from '../theme';
import { TicketPart } from './TicketPart';

interface TrainTicketProps {
  readonly from: string;
  readonly to: string;
  readonly day: string;
  readonly departs: string;
  readonly arrives: string;
  /** Such as "Straight through" or "Change in Warsaw". */
  readonly detail: string;
  /** On the stub, such as the coach and the seat. */
  readonly facts: readonly Fact[];
  /** Below the facts, such as "Window". */
  readonly note?: string;
}

const STACK_BELOW: number = 260;

const TrainTicket: FC<TrainTicketProps> = ({
  from,
  to,
  day,
  departs,
  arrives,
  detail,
  facts,
  note,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const isStacked = room < STACK_BELOW;

  return (
    <View onLayout={onLayout} style={!isStacked && styles.row}>
      <TicketPart
        seam={isStacked ? 'bottom' : 'end'}
        color="surface"
        style={[styles.journey, !isStacked && styles.wide]}
      >
        <Text variant="small" color="muted">
          {formatDay(day, locale, { weekday: 'long', day: 'numeric', month: 'long' })}
        </Text>
        <Text variant="title">{labels.fromTo(from, to)}</Text>
        <Text>{labels.range(formatTime(departs, locale), formatTime(arrives, locale))}</Text>
        <View style={styles.detail}>
          <Icon name="train" size={19} />
          <Text style={styles.detailText}>{detail}</Text>
        </View>
      </TicketPart>
      <TicketPart
        seam={isStacked ? 'top' : 'start'}
        color="accent"
        style={[styles.stub, isStacked && styles.stackedStub]}
      >
        {facts.map(({ term, detail: value }) => (
          <View key={term} accessible role="group" aria-label={`${term} ${value}`}>
            <Text variant="small" color="onAccent">
              {term}
            </Text>
            <Text variant="title" color="onAccent" role="none">
              {value}
            </Text>
          </View>
        ))}
        {note !== undefined && (
          <Text variant="small" color="onAccent">
            {note}
          </Text>
        )}
      </TicketPart>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  journey: { gap: 8, padding: 18 },
  wide: { flex: 1 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  detailText: { flexShrink: 1 },
  stub: { minWidth: 96, padding: 18 },
  stackedStub: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: 24 },
});

export { TrainTicket, type TrainTicketProps };
