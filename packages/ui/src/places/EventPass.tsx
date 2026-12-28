import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { IconButton } from '../actions';
import { Group, Text } from '../base';
import { Card } from '../content';
import { useLabels, useTheme } from '../theme';
import { CodePanel } from './CodePanel';
import { type ScanCode } from './scanCode';

interface EventTicket {
  readonly id: string;
  /** Such as "Row 8, seat 12". */
  readonly place: string;
  readonly code: ScanCode;
}

interface EventPassProps {
  readonly title: string;
  readonly detail: string;
  readonly tickets: readonly EventTicket[];
  /** The index of the ticket that shows. */
  readonly value: number;
  readonly onChange: (value: number) => void;
}

const EventPass: FC<EventPassProps> = ({ title, detail, tickets, value, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const ticket = tickets[value];

  return (
    <Group>
      <Card style={[styles.event, { backgroundColor: colors.accent }]}>
        <Text variant="title" color="onAccent">
          {title}
        </Text>
        <Text color="onAccent">{detail}</Text>
      </Card>
      {ticket !== undefined && <CodePanel code={ticket.code} caption={ticket.place} />}
      {tickets.length > 1 && (
        <Group direction="row">
          <IconButton
            icon="back"
            label={labels.ticketBefore}
            disabled={value === 0}
            onPress={() => onChange(value - 1)}
          />
          <Card style={styles.count}>
            <Text aria-live="polite" style={styles.countText}>
              {labels.ticketOf(value + 1, tickets.length)}
            </Text>
          </Card>
          <IconButton
            icon="next"
            label={labels.ticketAfter}
            disabled={value === tickets.length - 1}
            onPress={() => onChange(value + 1)}
          />
        </Group>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  event: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  count: { flex: 1, justifyContent: 'center', paddingVertical: 8 },
  countText: { textAlign: 'center' },
});

export { EventPass, type EventPassProps, type EventTicket };
