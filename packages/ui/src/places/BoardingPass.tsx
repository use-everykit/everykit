import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, TileGrid, useRoom } from '../base';
import { Card, type Fact } from '../content';
import { useLabels, useScript, useTheme } from '../theme';
import { CodePanel } from './CodePanel';
import { FlightRoute, type FlightEnd } from './FlightRoute';
import { type ScanCode } from './scanCode';

interface BoardingPassProps {
  readonly airline: string;
  /** Such as HA 318. */
  readonly flight: string;
  readonly from: FlightEnd;
  readonly to: FlightEnd;
  /** How long the flight takes, as the two times may be in different time zones. */
  readonly minutes: number;
  /** Up to four short ones, such as the gate and the seat. */
  readonly facts: readonly Fact[];
  readonly passenger: string;
  readonly code: ScanCode;
  readonly inWallet?: boolean;
  readonly onAddToWallet?: () => void;
}

/** With less room for each than this, the facts are two by two. */
const FACT_WIDTH: number = 80;
/** The same for Arabic, where half of the day stands after the time. */
const JOINED_FACT_WIDTH: number = 92;

const BoardingPass: FC<BoardingPassProps> = ({
  airline,
  flight,
  from,
  to,
  minutes,
  facts,
  passenger,
  code,
  inWallet = false,
  onAddToWallet,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const factWidth = useScript().isJoined ? JOINED_FACT_WIDTH : FACT_WIDTH;

  return (
    <Group onLayout={onLayout}>
      <Card style={{ backgroundColor: colors.primary }}>
        <View style={styles.airline}>
          <Text weight="semibold" color="onPrimary">
            {airline}
          </Text>
          <Text color="onPrimary">{flight}</Text>
        </View>
        <FlightRoute from={from} to={to} minutes={minutes} />
      </Card>
      <TileGrid columns={room < facts.length * factWidth ? 2 : facts.length}>
        {facts.map(({ term, detail }) => (
          <Card
            key={term}
            accessible
            role="group"
            aria-label={`${term} ${detail}`}
            style={styles.fact}
          >
            <Text variant="small" color="muted">
              {term}
            </Text>
            <Text variant="heading" role="none">
              {detail}
            </Text>
          </Card>
        ))}
      </TileGrid>
      <CodePanel code={code} caption={passenger} />
      {onAddToWallet !== undefined && (
        <Button
          variant="secondary"
          icon={inWallet ? 'check' : 'wallet'}
          disabled={inWallet}
          onPress={onAddToWallet}
        >
          {inWallet ? labels.inWallet : labels.addToWallet}
        </Button>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  airline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 16,
  },
  fact: { gap: 4, padding: 14 },
});

export { BoardingPass, type BoardingPassProps };
