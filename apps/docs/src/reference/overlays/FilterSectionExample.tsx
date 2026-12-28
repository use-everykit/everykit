import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Chips, FilterSection, Segments, type Option } from '@everykit/ui';

type Rooms = 'any' | '1' | '2' | '3';
type Extra = 'balcony' | 'garden' | 'elevator';

const ROOMS: readonly Option<Rooms>[] = [
  { value: 'any', label: 'Any' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3 or more' },
];

const EXTRAS: readonly Option<Extra>[] = [
  { value: 'balcony', label: 'Balcony' },
  { value: 'garden', label: 'Garden' },
  { value: 'elevator', label: 'Elevator' },
];

const FilterSectionExample: FC = () => {
  const [rooms, setRooms] = useState<Rooms>('2');
  const [extras, setExtras] = useState<readonly Extra[]>(['balcony']);

  return (
    <View style={styles.filters}>
      <FilterSection title="Rooms">
        <Segments label="Rooms" options={ROOMS} value={rooms} onChange={setRooms} />
      </FilterSection>
      <FilterSection title="Extras">
        <Chips label="Extras" options={EXTRAS} value={extras} onChange={setExtras} />
      </FilterSection>
    </View>
  );
};

const styles = StyleSheet.create({
  filters: { gap: 20 },
});

export { FilterSectionExample };
