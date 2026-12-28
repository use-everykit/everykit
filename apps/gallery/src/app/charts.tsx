import { useState, type FC } from 'react';

import {
  ActivityGrid,
  BarChart,
  CategoryBars,
  DotPairs,
  Funnel,
  GapChart,
  Gauge,
  GoalRings,
  LineChart,
  PriceHistory,
  ProgressBar,
  ProgressRing,
  RatingBreakdown,
  ScaleBar,
  SmallMultiples,
  SplitBar,
  StackedBars,
  StorageBar,
  Text,
  useToast,
  type ActivityLevel,
  type DayPrice,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { chartsText, homeText, useFormats, useText } from '@/i18n';

const WATER: readonly number[] = [
  118, 131, 96, 104, 186, 212, 123, 109, 101, 122, 98, 170, 236, 142,
];

const PRICES: readonly DayPrice[] = [
  { day: '2026-10-10', price: 89 },
  { day: '2026-10-17', price: 92 },
  { day: '2026-10-24', price: 92 },
  { day: '2026-10-31', price: 85 },
  { day: '2026-11-07', price: 88 },
  { day: '2026-11-14', price: 79 },
  { day: '2026-11-21', price: 64 },
  { day: '2026-11-28', price: 68 },
  { day: '2026-12-05', price: 82 },
  { day: '2026-12-12', price: 95 },
  { day: '2026-12-19', price: 95 },
  { day: '2026-12-26', price: 78 },
  { day: '2027-01-02', price: 71 },
];

const RUNS: readonly (readonly ActivityLevel[])[] = [
  [0, 1, 1, 0, 0, 1, 2],
  [0, 0, 0, 0, 0, 1, 0],
  [0, 0, 1, 1, 0, 1, 2],
  [0, 1, 0, 0, 0, 1, 2],
  [0, 0, 1, 0, 0, 1, 2],
  [0, 1, 1, 1, 0, 0, 0],
  [0, 1, 0, 0, 0, 0, 2],
  [0, 0, 1, 0, 0, 1, 0],
  [0, 0, 1, 1, 0, 1, 2],
  [0, 0, 1, 1, 0, 1, 2],
  [0, 0, 0, 0, 0, 0, 2],
  [0, 1, 0, 1, 0, 1, 2],
  [0, 1, 1, 1, 0, 1, 2],
  [0, 1, 0, 1, 0, 0, 2],
  [0, 1, 1, 0, 0, 1, 2],
  [0, 1, 1, 1, 0, 0, 2],
  [0, 1, 0, 1, 0, 1, 2],
];

const KILOMETRES: Readonly<Record<ActivityLevel, number>> = { 0: 0, 1: 5, 2: 15 };

const RAIN = [
  { id: 'bergen', values: [240, 199, 192, 134, 100, 124, 144, 182, 270, 260, 250, 290] },
  { id: 'lisbon', values: [100, 85, 53, 68, 54, 16, 4, 6, 33, 101, 128, 127] },
  { id: 'cairo', values: [5, 4, 4, 1, 1, 0, 0, 0, 0, 1, 4, 6] },
  { id: 'hanoi', values: [19, 26, 44, 90, 188, 240, 288, 318, 265, 131, 43, 23] },
  { id: 'nairobi', values: [58, 50, 92, 243, 161, 39, 18, 23, 29, 57, 150, 109] },
  { id: 'osaka', values: [45, 62, 104, 104, 146, 185, 174, 113, 153, 136, 73, 56] },
] as const;

const MONTHS = [
  { value: '2026-09-01', amounts: [760, 270, 340] },
  { value: '2026-10-01', amounts: [730, 380, 400] },
  { value: '2026-11-01', amounts: [840, 440, 420] },
  { value: '2026-12-01', amounts: [1140, 780, 520] },
  { value: '2027-01-01', amounts: [710, 250, 330] },
] as const;

type Month = (typeof MONTHS)[number]['value'];

const VISITORS = [
  { day: 'mon', value: 34 },
  { day: 'tue', value: 48 },
  { day: 'wed', value: 40 },
  { day: 'thu', value: 62 },
  { day: 'fri', value: 74 },
  { day: 'sat', value: 100 },
  { day: 'sun', value: 55 },
] as const;

const FULL_DAY: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
const SHORT_DAY: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };

const DAY_IN_MS: number = 86_400_000;

const daysAfter = (day: string, days: number): string =>
  new Date(Date.parse(day) + days * DAY_IN_MS).toISOString().slice(0, 10);

const inThousands = (amount: number): number => Math.round(amount / 100) / 10;

const Water: FC = () => {
  const { water: text } = useText(chartsText);
  const { day: write, number } = useFormats();
  const [day, setDay] = useState<number>(12);

  return (
    <LineChart
      label={text.label}
      data={WATER.map((litres, index) => ({
        label: text.onDay(write(daysAfter('2026-12-26', index), FULL_DAY)),
        value: litres,
      }))}
      value={day}
      onChange={setDay}
      format={text.litres}
      formatTick={number}
      axis={[
        write('2026-12-26', SHORT_DAY),
        write('2027-01-01', SHORT_DAY),
        write('2027-01-08', SHORT_DAY),
      ]}
    />
  );
};

const Shoes: FC = () => {
  const { currency, prices: text } = useText(chartsText);
  const [price, setPrice] = useState<number>(6);

  return (
    <PriceHistory
      name={text.name}
      currency={currency}
      prices={PRICES}
      value={price}
      onChange={setPrice}
      min={50}
      max={100}
    />
  );
};

const Renovation: FC = () => {
  const { currency, renovation: text } = useText(chartsText);
  const { money, number } = useFormats();
  const short = (amount: number): string =>
    amount === 0 ? number(0) : text.thousands(number(inThousands(amount)));

  return (
    <GapChart
      title={text.over(money(3400, currency))}
      detail={text.detail}
      plan={[0, 2000, 4000, 7000, 10200, 12300, 14500, 16800, 18400, 20000, 21000]}
      actual={[0, 1400, 3100, 6300, 10700, 13500, 15700, 18900, 21800]}
      format={short}
      axis={text.axis}
      names={{ plan: text.plan(short(21_000)), actual: text.actual(short(21_800)) }}
    />
  );
};

const Sales: FC = () => {
  const { currency, sales: text } = useText(chartsText);
  const { day, money, number } = useFormats();
  const [month, setMonth] = useState<Month>('2026-12-01');

  return (
    <StackedBars
      label={text.label}
      parts={text.parts}
      bars={MONTHS.map(({ value, amounts }) => ({
        value,
        label: day(value, { month: 'short' }),
        amounts,
      }))}
      value={month}
      onChange={setMonth}
      format={(amount) => money(amount, currency)}
      formatTotal={(amount) => text.thousands(number(inThousands(amount)))}
    />
  );
};

const Runs: FC = () => {
  const { runs: text } = useText(chartsText);
  const { day } = useFormats();
  const [week, setWeek] = useState<number>(15);

  return (
    <ActivityGrid
      label={text.label}
      weeks={RUNS.map((days, index) => ({
        title: text.distance(days.reduce<number>((km, level) => km + KILOMETRES[level], 0)),
        detail: text.inWeekOf(
          days.filter((level) => level > 0).length,
          day(daysAfter('2026-09-14', index * 7)),
        ),
        days,
      }))}
      value={week}
      onChange={setWeek}
      levels={[text.rest, text.short, text.long]}
      axis={[
        day('2026-09-14', SHORT_DAY),
        day('2026-11-09', SHORT_DAY),
        day('2027-01-04', SHORT_DAY),
      ]}
    />
  );
};

const Storage: FC = () => {
  const { storage: text } = useText(chartsText);
  const showToast = useToast();
  const [hasBackups, setHasBackups] = useState<boolean>(true);

  const removeBackups = (): void => {
    setHasBackups(false);
    showToast(text.deleted);
  };

  return (
    <StorageBar
      total={128}
      format={text.gigabytes}
      parts={[
        { label: text.photos, size: 52 },
        { label: text.apps, size: 21 },
        { label: text.films, size: 18 },
        ...(hasBackups
          ? [
              {
                label: text.backups,
                size: 14,
                action: { label: text.delete, onPress: removeBackups },
              },
            ]
          : []),
      ]}
    />
  );
};

const Ratings: FC = () => {
  const { ratings: text } = useText(chartsText);
  const [stars, setStars] = useState<number | undefined>(undefined);

  return (
    <RatingBreakdown
      label={text.label}
      counts={[9, 5, 14, 61, 212]}
      value={stars}
      onChange={setStars}
    />
  );
};

const ChartsScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(chartsText);
  const { money, number } = useFormats();
  const { visitors, stall, goals, progress, boiler, ferritin, funnel, swimmers, spending } = text;

  return (
    <Page title={pages.charts}>
      <Section title={visitors.title}>
        <BarChart
          label={visitors.label}
          highlight={visitors.days.sat}
          data={VISITORS.map(({ day, value }) => ({ label: visitors.days[day], value }))}
        />
      </Section>
      <Section title={stall.title}>
        <SplitBar
          label={stall.label}
          parts={[
            { label: stall.table, value: 52 },
            { label: stall.plants, value: 30 },
            { label: stall.other, value: 18 },
          ]}
        />
      </Section>
      <Section title={text.water.title}>
        <Water />
      </Section>
      <Section title={text.prices.title}>
        <Shoes />
      </Section>
      <Section title={text.renovation.title}>
        <Renovation />
      </Section>
      <Section title={text.sales.title}>
        <Sales />
      </Section>
      <Section title={text.rain.title}>
        <SmallMultiples charts={RAIN.map(({ id, values }) => ({ label: text.rain[id], values }))} />
        <Text variant="small" color="muted">
          {text.rain.note}
        </Text>
      </Section>
      <Section title={text.runs.title}>
        <Runs />
      </Section>
      <Section title={goals.title}>
        <GoalRings
          goals={[
            { ...goals.walk, icon: 'walk', value: 6.2, goal: 8 },
            { ...goals.stand, icon: 'user', value: 9, goal: 10 },
            { ...goals.stretch, icon: 'yoga', value: 4, goal: 10 },
          ]}
        />
      </Section>
      <Section title={progress.title}>
        <ProgressRing label={progress.label} value={0.68} />
        <ProgressBar label={progress.label} value={0.68} />
      </Section>
      <Section title={boiler.title}>
        <Gauge
          label={boiler.label}
          value={1.4}
          max={3}
          good={[1, 2]}
          format={(pressure) => boiler.pressure(number(pressure))}
          detail={boiler.detail}
        />
      </Section>
      <Section title={ferritin.title}>
        <ScaleBar
          label={ferritin.label}
          value={22}
          format={ferritin.amount}
          bands={[
            { label: ferritin.below, until: 30, tone: 'warn', icon: 'arrow-down' },
            { label: ferritin.within, until: 200, tone: 'good', icon: 'check' },
            { label: ferritin.above, until: 260, tone: 'warn', icon: 'arrow-up' },
          ]}
        />
        <Text variant="small" color="muted">
          {ferritin.note}
        </Text>
      </Section>
      <Section title={funnel.title}>
        <Funnel
          steps={[
            { label: funnel.opened, count: 840 },
            { label: funnel.chose, count: 512 },
            { label: funnel.phoned, count: 398 },
            { label: funnel.came, count: 371 },
          ]}
        />
      </Section>
      <Section title={swimmers.title}>
        <DotPairs
          title={swimmers.heading}
          names={swimmers.years}
          max={100}
          format={swimmers.percent}
          pairs={[
            { label: swimmers.schools.oak, from: 41, to: 68 },
            { label: swimmers.schools.brigid, from: 55, to: 71 },
            { label: swimmers.schools.river, from: 72, to: 64 },
            { label: swimmers.schools.hill, from: 38, to: 45 },
          ]}
        />
      </Section>
      <Section title={spending.title}>
        <CategoryBars
          format={(amount) => money(amount, text.currency)}
          items={[
            { label: spending.groceries, icon: 'carrot', amount: 412, limit: 450 },
            { label: spending.eatingOut, icon: 'bread', amount: 186, limit: 120 },
            { label: spending.gettingAround, icon: 'tram', amount: 74, limit: 90 },
            { label: spending.plants, icon: 'leaf', amount: 38, limit: 60 },
          ]}
        />
        <Text variant="small" color="muted">
          {spending.note}
        </Text>
      </Section>
      <Section title={text.storage.title}>
        <Storage />
      </Section>
      <Section title={text.ratings.title}>
        <Ratings />
      </Section>
    </Page>
  );
};

export { ChartsScreen as default };
