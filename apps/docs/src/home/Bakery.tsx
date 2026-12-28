import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AddStepper,
  BarChart,
  BuyButton,
  Calendar,
  Card,
  FollowButton,
  Group,
  ListItem,
  Slider,
  Switch,
  WatchFrame,
  WatchTimer,
  type FollowState,
  type TimerTime,
} from '@everykit/ui';

const LOAVES_SOLD = [
  { label: 'Mon', value: 34 },
  { label: 'Tue', value: 41 },
  { label: 'Wed', value: 38 },
  { label: 'Thu', value: 52 },
  { label: 'Fri', value: 67 },
  { label: 'Sat', value: 93 },
] as const;

const Order: FC = () => {
  const [rye, setRye] = useState<number>(2);
  const [buns, setBuns] = useState<number>(0);

  return (
    <Group>
      <ListItem
        title="Rye loaf"
        detail="Baked at six"
        trailing={<AddStepper label="Rye loaf" value={rye} max={6} onChange={setRye} />}
      />
      <ListItem
        title="Cardamom bun"
        detail="Four left"
        trailing={<AddStepper label="Cardamom bun" value={buns} max={4} onChange={setBuns} />}
      />
      <BuyButton price={rye * 4.8 + buns * 2.6} currency="EUR" onPress={() => undefined}>
        Order for pickup
      </BuyButton>
    </Group>
  );
};

const Oven: FC = () => {
  const [degrees, setDegrees] = useState<number>(230);
  const [hasSteam, setHasSteam] = useState<boolean>(true);

  return (
    <Group>
      <Card>
        <Slider
          label="Oven"
          min={120}
          max={280}
          step={5}
          value={degrees}
          onChange={setDegrees}
          format={(value) => `${value} °C`}
        />
      </Card>
      <Card>
        <Switch value={hasSteam} onChange={setHasSteam}>
          Steam for the first ten minutes
        </Switch>
      </Card>
    </Group>
  );
};

const Baker: FC = () => {
  const [state, setState] = useState<FollowState>('none');

  return (
    <ListItem
      icon="user"
      title="Ilse Verbeek"
      detail="Baker in Ghent"
      trailing={<FollowButton name="Ilse Verbeek" value={state} onChange={setState} />}
    />
  );
};

const DoughTimer: FC = () => {
  const [time, setTime] = useState<TimerTime>({ length: 720, passed: 190 });

  return (
    <View style={styles.watch}>
      <WatchFrame>
        <WatchTimer
          label="Dough"
          value={time}
          onChange={setTime}
          onClose={() => setTime({ length: 720, passed: 0 })}
        />
      </WatchFrame>
    </View>
  );
};

const Pickup: FC = () => {
  const [day, setDay] = useState<string>('2027-03-18');

  return <Calendar value={day} today="2027-03-12" onChange={setDay} />;
};

const Bakery: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <Pickup />
      <Baker />
    </div>
    <div className="showcase-column">
      <Order />
      <BarChart
        label="Loaves sold"
        data={LOAVES_SOLD}
        highlight="Sat"
        format={(value) => `${value} loaves`}
      />
    </div>
    <div className="showcase-column">
      <DoughTimer />
      <Oven />
    </div>
  </div>
);

const styles = StyleSheet.create({
  watch: { alignItems: 'center' },
});

export { Bakery };
