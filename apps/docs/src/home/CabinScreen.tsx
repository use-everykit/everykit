import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  BuyButton,
  DateRangeField,
  GuestPicker,
  Rating,
  Text,
  useTheme,
  useToast,
  type DateRange,
  type GuestKind,
} from '@everykit/ui';

type Guest = 'adults' | 'children';

const GUESTS: readonly GuestKind<Guest>[] = [
  { value: 'adults', label: 'Adults', min: 1 },
  { value: 'children', label: 'Children', detail: 'Up to 12 years' },
];

const NIGHT: number = 94;
const DAY_MS: number = 86_400_000;

const nightsIn = ({ from, until }: DateRange): number =>
  from === undefined || until === undefined
    ? 0
    : Math.round((Date.parse(until) - Date.parse(from)) / DAY_MS);

const Fjord: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height={196} viewBox="0 0 400 196" preserveAspectRatio="xMidYMid slice">
      <Path d="M-400 0H800V196H-400z" fill={colors.tint} />
      <Circle cx={292} cy={58} r={24} fill={colors.accent} />
      <Path d="M-400 196V120L40 60l110 70 90-50L800 170v26z" fill={colors.primary} />
      <Path d="M150 160v-28l28-20 28 20v28z" fill={colors.canvas} />
      <Path d="M171 160v-16h14v16z" fill={colors.primary} />
    </Svg>
  );
};

const CabinScreen: FC = () => {
  const showToast = useToast();
  const [stay, setStay] = useState<DateRange>({ from: '2027-05-21', until: '2027-05-24' });
  const [guests, setGuests] = useState<Readonly<Record<Guest, number>>>({
    adults: 2,
    children: 1,
  });
  const nights = nightsIn(stay);

  return (
    <View style={styles.screen}>
      <Fjord />
      <View style={styles.content}>
        <View style={styles.name}>
          <Text variant="heading">Cabin above the fjord</Text>
          <View style={styles.rating}>
            <Rating label="Average" value={4.6} size="small" />
            <Text variant="small" color="muted">
              4.6 from 83 guests
            </Text>
          </View>
        </View>
        <DateRangeField
          names={['Arrive', 'Leave']}
          value={stay}
          onChange={setStay}
          min="2027-05-18"
          max="2027-08-31"
        />
        <GuestPicker label="Guests" options={GUESTS} value={guests} max={5} onChange={setGuests} />
        <View style={styles.bottom}>
          <BuyButton
            price={nights * NIGHT}
            currency="EUR"
            disabled={nights === 0}
            onPress={() => showToast('The cabin is yours', { icon: 'check', tone: 'good' })}
          >
            {nights === 1 ? 'Book 1 night' : `Book ${nights} nights`}
          </BuyButton>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, gap: 20, padding: 16 },
  name: { gap: 4 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bottom: { flex: 1, justifyContent: 'flex-end' },
});

export { CabinScreen };
