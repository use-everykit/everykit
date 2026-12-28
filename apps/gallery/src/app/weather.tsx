import { useState, type FC } from 'react';

import {
  DaylightArc,
  DishList,
  FloorPlan,
  ForecastRange,
  Group,
  ListItem,
  Panes,
  PropertyCard,
  Stepper,
  Text,
  TideChart,
  useToast,
  WeatherNow,
  ZoneOverlap,
  type TideTurn,
} from '@everykit/ui';

import { Page, Section, Town } from '@/components';
import { homeText, useFormats, useText, weatherText } from '@/i18n';

const HOURS = [
  { time: '13:00', degrees: 6, icon: 'rain' },
  { time: '14:00', degrees: 6, icon: 'rain' },
  { time: '15:00', degrees: 7, icon: 'drop' },
  { time: '16:00', degrees: 7, icon: 'cloud' },
  { time: '17:00', degrees: 6, icon: 'cloud' },
  { time: '18:00', degrees: 4, icon: 'wind' },
  { time: '19:00', degrees: 3, icon: 'wind' },
  { time: '20:00', degrees: 1, icon: 'snow' },
  { time: '21:00', degrees: -1, icon: 'snow' },
] as const;

const TEN_DAYS = [
  { day: '2027-01-08', low: 0, high: 7, icon: 'rain', sky: 'rain' },
  { day: '2027-01-09', low: -3, high: 2, icon: 'snow', sky: 'wetSnow' },
  { day: '2027-01-10', low: -5, high: -1, icon: 'snow', sky: 'snow' },
  { day: '2027-01-11', low: -4, high: 1, icon: 'cloud', sky: 'clouds' },
  { day: '2027-01-12', low: -6, high: 0, icon: 'sun', sky: 'sun' },
  { day: '2027-01-13', low: -5, high: 2, icon: 'sun', sky: 'sun' },
  { day: '2027-01-14', low: -1, high: 4, icon: 'cloud-sun', sky: 'sunAndClouds' },
  { day: '2027-01-15', low: 2, high: 6, icon: 'rain', sky: 'rain' },
  { day: '2027-01-16', low: 4, high: 9, icon: 'rain', sky: 'showers' },
  { day: '2027-01-17', low: 3, high: 8, icon: 'wind', sky: 'wind' },
] as const;

const TIDES: readonly TideTurn[] = [
  { time: '03:12', height: 3.3 },
  { time: '09:24', height: 0.7 },
  { time: '15:36', height: 3.1 },
  { time: '21:48', height: 0.9 },
];

const TABLES = [
  { id: 'one', number: 1, chairs: 2, x: 0.13, y: 0.22, spot: 'byWindow' },
  { id: 'two', number: 2, chairs: 2, x: 0.38, y: 0.22, spot: 'byWindow', isTaken: true },
  { id: 'three', number: 3, chairs: 4, x: 0.74, y: 0.21, spot: 'byWindow' },
  { id: 'four', number: 4, chairs: 6, x: 0.23, y: 0.52, spot: 'inMiddle' },
  { id: 'five', number: 5, chairs: 4, x: 0.74, y: 0.54, spot: 'nearKitchen' },
  { id: 'six', number: 6, chairs: 2, x: 0.48, y: 0.83, spot: 'nearDoor' },
] as const;

const TEAM = [
  { id: 'ines', timeZone: 'Europe/Lisbon' },
  { id: 'leyla', timeZone: 'Asia/Baku' },
  { id: 'kenji', timeZone: 'Asia/Tokyo' },
] as const;

const HourlyWeather: FC = () => {
  const { hourly: text } = useText(weatherText);
  const [hour, setHour] = useState<string>('13:00');

  return (
    <WeatherNow
      place={text.place}
      hours={HOURS.map((item) => ({ ...item, text: text.hours[item.time] }))}
      value={hour}
      onChange={setHour}
    />
  );
};

const Overlap: FC = () => {
  const { overlap: text } = useText(weatherText);
  const [meeting, setMeeting] = useState<number>(9);

  return (
    <ZoneOverlap
      label={text.label}
      people={TEAM.map((person) => ({ ...person, ...text[person.id] }))}
      home="Europe/Lisbon"
      day="2027-01-12"
      value={meeting}
      onChange={setMeeting}
    />
  );
};

const Restaurant: FC = () => {
  const { restaurant: text } = useText(weatherText);
  const { number } = useFormats();
  const [party, setParty] = useState<number>(4);
  const [table, setTable] = useState<string | undefined>('three');

  const changeParty = (people: number): void => {
    setParty(people);
    if ((TABLES.find((item) => item.id === table)?.chairs ?? 0) < people) setTable(undefined);
  };

  return (
    <>
      <Stepper label={text.people} value={party} min={1} max={6} onChange={changeParty} />
      <FloorPlan
        label={text.label}
        tables={TABLES.map(({ number: name, spot, ...place }) => ({
          ...place,
          name: number(name),
          detail: text[spot],
        }))}
        openings={[
          { kind: 'window', label: text.window, wall: 'top', from: 0.22, to: 0.78 },
          { kind: 'door', label: text.door, wall: 'bottom', from: 0.12, to: 0.28 },
        ]}
        corners={[{ label: text.kitchen, corner: 'bottomRight', width: 0.3, height: 0.24 }]}
        party={party}
        value={table}
        onChange={setTable}
      />
    </>
  );
};

const Dinner: FC = () => {
  const { currency, menu: text } = useText(weatherText);
  const [order, setOrder] = useState<Readonly<Record<string, number>>>({ fish: 1 });

  return (
    <DishList
      sections={[
        {
          title: text.starters,
          dishes: [
            { id: 'leek', ...text.leek, price: 9 },
            { id: 'fish', ...text.fish, price: 12 },
          ],
        },
        {
          title: text.grill,
          dishes: [
            { id: 'chicken', ...text.chicken, price: 19 },
            { id: 'cabbage', ...text.cabbage, price: 14.5, isSoldOut: true },
          ],
        },
      ]}
      currency={currency}
      value={order}
      onChange={setOrder}
    />
  );
};

const Repairs: FC = () => {
  const { repairs: text } = useText(weatherText);
  const [repairId, setRepairId] = useState<string>();
  const repair = text.items.find((item) => item.id === repairId);

  return (
    <Panes
      title={text.title}
      collapseBelow={500}
      onBack={() => setRepairId(undefined)}
      list={
        <Group>
          {text.items.map(({ id, title, place }) => (
            <ListItem
              key={id}
              title={title}
              detail={place}
              weight={id === repairId ? 'semibold' : 'regular'}
              onPress={() => setRepairId(id)}
            />
          ))}
        </Group>
      }
      detail={
        repair && (
          <>
            <Text variant="title">{repair.title}</Text>
            <Text color="muted">{repair.place}</Text>
            <Text>{repair.text}</Text>
          </>
        )
      }
      empty={<Text color="muted">{text.empty}</Text>}
    />
  );
};

const WeatherScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(weatherText);
  const { rent } = text;
  const showToast = useToast();
  const [sunTime, setSunTime] = useState<string>('14:10');
  const [tideTime, setTideTime] = useState<string>('11:00');

  return (
    <Page title={pages.weather}>
      <Section title={text.hourly.title}>
        <HourlyWeather />
      </Section>
      <Section title={text.forecast.title}>
        <ForecastRange
          days={TEN_DAYS.map(({ sky, ...day }) => ({ ...day, text: text.forecast[sky] }))}
          today="2027-01-08"
        />
      </Section>
      <Section title={text.daylight}>
        <DaylightArc sunrise="08:01" sunset="17:26" value={sunTime} onChange={setSunTime} />
      </Section>
      <Section title={text.tide}>
        <TideChart turns={TIDES} value={tideTime} onChange={setTideTime} />
      </Section>
      <Section title={text.overlap.title}>
        <Overlap />
      </Section>
      <Section title={text.restaurant.title}>
        <Restaurant />
      </Section>
      <Section title={text.menu.title}>
        <Dinner />
      </Section>
      <Section title={rent.title}>
        <PropertyCard
          picture={<Town />}
          price={940}
          currency={text.currency}
          period={rent.period}
          detail={rent.detail}
          facts={[
            { icon: 'bed', text: rent.rooms },
            { icon: 'shower', text: rent.baths },
            { icon: 'expand', text: rent.size },
          ]}
          onPress={() => showToast(rent.opens)}
        />
      </Section>
      <Section title={text.repairs.section}>
        <Repairs />
      </Section>
    </Page>
  );
};

export { WeatherScreen as default };
