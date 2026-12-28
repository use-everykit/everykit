import { useState, type FC } from 'react';

import {
  BirthDateField,
  Calendar,
  Clocks,
  Countdown,
  DateField,
  DateRangeField,
  DayParts,
  Notice,
  Text,
  TimeField,
  TimeGrid,
  TimeSlots,
  type DateRange,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { datesText, homeText, useText } from '@/i18n';

const TODAY: string = '2027-01-09';

const CLOCKS = [
  { id: 'recife', timeZone: 'America/Recife' },
  { id: 'tromso', timeZone: 'Europe/Oslo' },
  { id: 'kathmandu', timeZone: 'Asia/Kathmandu' },
  { id: 'sapporo', timeZone: 'Asia/Tokyo' },
] as const;

const DAY_PARTS = [
  { value: 'morning', icon: 'sunrise', from: '07:00', until: '11:00' },
  { value: 'noon', icon: 'sun', from: '11:00', until: '14:00' },
  { value: 'afternoon', icon: 'sunset', from: '14:00', until: '18:00' },
  { value: 'evening', icon: 'moon', from: '18:00', until: '21:00' },
] as const;

type PartOfDay = (typeof DAY_PARTS)[number]['value'];

const isMonday = (day: string): boolean => new Date(`${day}T00:00:00Z`).getUTCDay() === 1;

const DatesScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(datesText);
  const { fields, times, parts: dayParts, countdown, clocks } = text;
  const [stay, setStay] = useState<DateRange>({ from: '2027-01-14', until: '2027-01-18' });
  const [visit, setVisit] = useState<string | undefined>(undefined);
  const [trip, setTrip] = useState<DateRange>({ from: '2027-01-14', until: '2027-01-18' });
  const [collection, setCollection] = useState<string | undefined>('2027-01-20');
  const [returned, setReturned] = useState<string | undefined>(undefined);
  const [born, setBorn] = useState<string | undefined>('1992-02-29');
  const [alarm, setAlarm] = useState<string | undefined>(undefined);
  const [departure, setDeparture] = useState<string>('14:20');
  const [slot, setSlot] = useState<string | undefined>('13:00');
  const [parts, setParts] = useState<readonly PartOfDay[]>(['noon', 'afternoon']);

  return (
    <Page title={pages.dates}>
      <Section title={text.stay}>
        <Calendar mode="range" value={stay} onChange={setStay} min={TODAY} today={TODAY} />
      </Section>
      <Section title={text.visit.title}>
        <Calendar
          value={visit}
          onChange={setVisit}
          min={TODAY}
          max="2027-03-31"
          isDisabled={isMonday}
          weekStart="sun"
          today={TODAY}
        />
        <Text variant="small" color="muted">
          {text.visit.note}
        </Text>
      </Section>
      <Section title={fields.title}>
        <DateRangeField
          names={[fields.arrive, fields.leave]}
          value={trip}
          onChange={setTrip}
          min={TODAY}
          max="2027-06-30"
        />
        <DateField
          label={fields.collect}
          value={collection}
          onChange={setCollection}
          min={TODAY}
          today={TODAY}
          hint={fields.collectHint}
        />
        <DateField
          label={fields.returnCar}
          value={returned}
          onChange={setReturned}
          min={TODAY}
          today={TODAY}
          error={returned === undefined ? fields.returnCarError : undefined}
        />
      </Section>
      <Section title={text.birth.title}>
        <BirthDateField
          label={text.birth.label}
          value={born}
          onChange={setBorn}
          minAge={18}
          today={TODAY}
        />
      </Section>
      <Section title={times.title}>
        <TimeField label={times.alarm} value={alarm} onChange={setAlarm} />
        <TimeField label={times.ferry} value="22:45" onChange={setAlarm} disabled />
      </Section>
      <Section title={text.grid}>
        <TimeGrid value={departure} onChange={setDeparture} />
      </Section>
      <Section title={text.slots.title}>
        <TimeSlots
          label={text.slots.label}
          value={slot}
          onChange={setSlot}
          slots={[
            { time: '09:00' },
            { time: '10:30' },
            { time: '13:00' },
            { time: '14:30', disabled: true },
            { time: '16:00' },
            { time: '17:30', disabled: true },
            { time: '18:15' },
          ]}
        />
      </Section>
      <Section title={dayParts.title}>
        <DayParts
          label={dayParts.label}
          value={parts}
          onChange={setParts}
          options={DAY_PARTS.map((part) => ({ ...part, label: dayParts[part.value] }))}
        />
      </Section>
      <Section title={countdown.title}>
        <Countdown to="2027-02-01" today={TODAY} label={countdown.label} detail={countdown.detail}>
          <Notice icon="passport">{countdown.passports}</Notice>
        </Countdown>
      </Section>
      <Section title={clocks.title}>
        <Clocks
          places={CLOCKS.map((place) => ({ ...place, ...clocks[place.id] }))}
          home="Europe/Lisbon"
        />
      </Section>
    </Page>
  );
};

export { DatesScreen as default };
