import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { FloorPlan, Stepper, type FloorTable } from '@everykit/ui';

const TABLES: readonly FloorTable[] = [
  { id: 'a', name: '1', chairs: 2, x: 0.15, y: 0.24, detail: 'by the window' },
  { id: 'b', name: '2', chairs: 4, x: 0.5, y: 0.24, detail: 'by the window' },
  { id: 'c', name: '3', chairs: 2, x: 0.84, y: 0.24, detail: 'by the window', isTaken: true },
  { id: 'd', name: '4', chairs: 6, x: 0.27, y: 0.72, detail: 'at the back' },
];

const FloorPlanExample: FC = () => {
  const [party, setParty] = useState<number>(3);
  const [table, setTable] = useState<string>();

  const changeParty = (people: number): void => {
    setParty(people);
    setTable(undefined);
  };

  return (
    <View style={styles.booking}>
      <Stepper label="Guests" value={party} min={1} max={6} onChange={changeParty} />
      <FloorPlan
        label="Tables"
        tables={TABLES}
        party={party}
        value={table}
        onChange={setTable}
        openings={[{ kind: 'window', label: 'Garden', wall: 'top', from: 0.2, to: 0.8 }]}
        corners={[{ label: 'Bar', corner: 'bottomRight', width: 0.34, height: 0.3 }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  booking: { gap: 20 },
});

export { FloorPlanExample };
