import { useState, type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  BoardingPass,
  Departures,
  Itinerary,
  ParcelMap,
  TideChart,
  useTheme,
  useToast,
  WeatherNow,
  type Departure,
  type ItineraryStop,
  type TideTurn,
  type WeatherHour,
} from '@everykit/ui';

/** The bars and gaps of a Code 128 barcode, one digit for the width of each. */
const BARS: readonly number[] = Array.from(
  '2112142131132311312232112232111231222212311214212331112',
  Number,
);

const HOURS: readonly WeatherHour[] = [
  { time: '09:00', degrees: 11, icon: 'fog', text: 'Fog, clearing' },
  { time: '10:00', degrees: 14, icon: 'cloud-sun', text: 'Some sun' },
  { time: '11:00', degrees: 17, icon: 'sun', text: 'Sunny' },
  { time: '12:00', degrees: 19, icon: 'sun', text: 'Sunny' },
  { time: '13:00', degrees: 18, icon: 'cloud', text: 'Clouds from the west' },
  { time: '14:00', degrees: 15, icon: 'rain', text: 'Rain' },
];

const TURNS: readonly TideTurn[] = [
  { time: '02:05', height: 0.7 },
  { time: '08:12', height: 3.8 },
  { time: '14:28', height: 0.8 },
  { time: '20:36', height: 3.6 },
];

const TRAINS: readonly Departure[] = [
  { id: 'porto', time: '08:09', to: 'Porto', detail: 'Stops at Coimbra', track: '3' },
  { id: 'faro', time: '08:14', expected: '08:21', to: 'Faro', track: '7' },
  { id: 'evora', time: '08:32', to: 'Évora', track: '1', isCancelled: true },
];

const WALK: readonly ItineraryStop[] = [
  {
    id: 'hotel',
    time: '09:20',
    name: 'Hotel',
    legs: [{ icon: 'walk', text: 'Walk 4 minutes' }],
  },
  {
    id: 'square',
    time: '09:26',
    name: 'Market Square',
    legs: [{ icon: 'tram', line: 'Tram 9', text: '6 stops' }],
  },
  { id: 'museum', time: '09:48', name: 'Tile museum' },
];

const Streets: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
      <Path
        d="M-400 60H800M-400 150H800M80 0v210M230 0v210M340 0v210"
        stroke={colors.canvas}
        strokeWidth={14}
      />
      <Path d="M80 60h150v90h110" stroke={colors.primary} strokeWidth={6} fill="none" />
      <Circle cx={230} cy={105} r={12} fill={colors.primary} />
      <Circle cx={340} cy={150} r={9} fill={colors.accent} />
    </Svg>
  );
};

const Flight: FC = () => {
  const [inWallet, setInWallet] = useState<boolean>(false);

  return (
    <BoardingPass
      airline="Skarv Air"
      flight="SR 1180"
      from={{ code: 'LIS', city: 'Lisbon', time: '09:40' }}
      to={{ code: 'BGO', city: 'Bergen', time: '14:25' }}
      minutes={225}
      facts={[
        { term: 'Gate', detail: 'B4' },
        { term: 'Boards', detail: '9:05 AM' },
        { term: 'Seat', detail: '14F' },
      ]}
      passenger="Joana Pires"
      code={{ bars: BARS }}
      inWallet={inWallet}
      onAddToWallet={() => setInWallet(true)}
    />
  );
};

const Weather: FC = () => {
  const [hour, setHour] = useState<string>('10:00');

  return <WeatherNow place="Lisbon" hours={HOURS} value={hour} onChange={setHour} />;
};

const Tide: FC = () => {
  const [time, setTime] = useState<string>('10:30');

  return <TideChart turns={TURNS} value={time} onChange={setTime} />;
};

const Travel: FC = () => {
  const showToast = useToast();

  return (
    <div className="showcase">
      <div className="showcase-column">
        <Flight />
        <Tide />
      </div>
      <div className="showcase-column">
        <Weather />
        <Departures
          label="Trains from Lisbon"
          rows={TRAINS}
          onPressRow={(id) =>
            showToast(`Opens the train to ${TRAINS.find((train) => train.id === id)?.to ?? id}`)
          }
        />
      </div>
      <div className="showcase-column">
        <ParcelMap
          map={<Streets />}
          title="Arrives around 11:40"
          detail="Three stops before yours"
          step={3}
          stepCount={4}
          stepName="out for delivery"
          courier={{ name: 'Goran Petek', detail: 'Cargo bike, 9 parcels' }}
          onCall={() => showToast('Calls Goran')}
        />
        <Itinerary stops={WALK} />
      </div>
    </div>
  );
};

export { Travel };
