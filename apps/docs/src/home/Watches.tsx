import { useState, type FC } from 'react';

import {
  WatchDeparture,
  WatchFace,
  WatchFrame,
  WatchHeartRate,
  WatchHome,
  WatchNotification,
  WatchPlayer,
  WatchScreen,
  WatchSleep,
  WatchTicket,
  WatchWeather,
  WatchWorkout,
  type Departure,
  type Option,
  type RunningTime,
  type SleepSpan,
  type WeatherHour,
} from '@everykit/ui';

type Light = 'desk' | 'stairs';

const NOON: number = new Date(2027, 4, 11, 12, 6).getTime();

const SINCE_NOON: readonly number[] = [64, 66, 63, 71, 88, 102, 97, 84, 76, 72, 70, 74, 69, 67];

const HOURS: readonly WeatherHour[] = [
  { time: '15:00', degrees: 17, icon: 'cloud-sun', text: 'Some sun' },
  { time: '16:00', degrees: 16, icon: 'cloud', text: 'Overcast' },
  { time: '17:00', degrees: 14, icon: 'rain', text: 'Showers' },
];

const TRAINS: readonly Departure[] = [
  { id: 'lindau', time: '17:06', to: 'Lindau', track: '3' },
  { id: 'seefeld', time: '17:11', expected: '17:19', to: 'Seefeld', track: '1' },
];

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 31 },
  { stage: 'deep', minutes: 64 },
  { stage: 'light', minutes: 48 },
  { stage: 'dreams', minutes: 27 },
  { stage: 'light', minutes: 72 },
  { stage: 'deep', minutes: 33 },
  { stage: 'dreams', minutes: 52 },
];

const LIGHTS: readonly Option<Light>[] = [
  { value: 'desk', label: 'Desk' },
  { value: 'stairs', label: 'Stairs' },
];

/** The bars and gaps of a Code 128 barcode, one digit for the width of each. */
const BARS: readonly number[] = Array.from('2112143131211123312212311232213121132331112', Number);

const SONGS = [
  { title: 'Slow Ferry', artist: 'Nora Vik' },
  { title: 'Copper Wire', artist: 'Hollow Pines' },
] as const;

const Ride: FC = () => {
  const [time, setTime] = useState<RunningTime>({ passed: 1526 });

  return (
    <WatchWorkout
      icon="bike"
      title="11.8"
      detail="km at 27.9 km/h"
      heart={{ rate: 141, zone: 3 }}
      value={time}
      onChange={setTime}
      onEnd={() => setTime({ passed: 0 })}
    />
  );
};

const Music: FC = () => {
  const [index, setIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(0.35);
  const { title, artist } = SONGS[index] ?? SONGS[0];

  return (
    <WatchPlayer
      title={title}
      artist={artist}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onPrevious={() => setIndex((index + 1) % SONGS.length)}
      onNext={() => setIndex((index + 1) % SONGS.length)}
      volume={volume}
      onVolumeChange={setVolume}
    />
  );
};

const Shift: FC = () => {
  const [answer, setAnswer] = useState<string>('Ines, late shift');

  return (
    <WatchNotification
      icon="calendar"
      time="16:20"
      title="Swap Friday?"
      detail={answer}
      actions={[
        { label: 'Accept', icon: 'check', onPress: () => setAnswer('You work on Friday') },
        { label: 'Decline', onPress: () => setAnswer('Ines was told') },
      ]}
    />
  );
};

const Home: FC = () => {
  const [lit, setLit] = useState<readonly Light[]>(['desk']);
  const [target, setTarget] = useState<number>(21);

  return (
    <WatchHome
      title="Home"
      lights={LIGHTS}
      value={lit}
      onChange={setLit}
      heating={{ target, measured: 19.5, onChange: setTarget }}
    />
  );
};

const Watches: FC = () => (
  <div className="watches">
    <WatchFrame>
      <WatchFace
        variant="hands"
        now={NOON}
        rings={[
          { text: '7.4k', label: '7,400 steps', share: 0.74 },
          { text: '61%', label: 'Battery at 61%', share: 0.61 },
        ]}
        line="Dentist 14:30"
      />
    </WatchFrame>
    <WatchFrame>
      <Ride />
    </WatchFrame>
    <WatchFrame>
      <Music />
    </WatchFrame>
    <WatchFrame>
      <WatchScreen title="Bergen">
        <WatchWeather hours={HOURS} />
      </WatchScreen>
    </WatchFrame>
    <WatchFrame>
      <WatchTicket code={{ bars: BARS }} title="Row H, seat 7" detail="Doors at 19:30" />
    </WatchFrame>
    <WatchFrame>
      <WatchScreen>
        <WatchHeartRate rate={68} history={SINCE_NOON} detail="Since noon" />
      </WatchScreen>
    </WatchFrame>
    <WatchFrame>
      <Shift />
    </WatchFrame>
    <WatchFrame>
      <WatchScreen title="Central">
        <WatchDeparture now="16:58" departures={TRAINS} />
      </WatchScreen>
    </WatchFrame>
    <WatchFrame>
      <Home />
    </WatchFrame>
    <WatchFrame>
      <WatchScreen title="Last night">
        <WatchSleep from="22:55" stages={NIGHT} />
      </WatchScreen>
    </WatchFrame>
  </div>
);

export { Watches };
