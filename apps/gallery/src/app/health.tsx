import { useEffect, useState, type FC } from 'react';

import {
  BodyMap,
  BodyMeasures,
  Checklist,
  DoseField,
  LabResult,
  MedicineDay,
  Notice,
  NutritionLabel,
  SetTable,
  SleepStages,
  type BodySize,
  type BodyView,
  type ChecklistItem,
  type DoseAmount,
  type Pains,
  type SleepSpan,
  type UnitSystem,
  type WorkoutSet,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { healthText, homeText, useText } from '@/i18n';

type Portion = 'bowl' | 'hundred';
type MealTime = 'morning' | 'midday' | 'night';

interface RecipeStep {
  readonly id: 'rub' | 'rest' | 'roll' | 'fill';
  readonly minutes?: number;
}

const FACTS = [
  { id: 'energy', amount: 412, daily: 2000 },
  { id: 'fat', amount: 14.2, daily: 70 },
  { id: 'saturated', amount: 2.1, daily: 20, indented: true },
  { id: 'carbohydrate', amount: 58, daily: 260 },
  { id: 'sugars', amount: 12.4, daily: 90, indented: true },
  { id: 'fibre', amount: 8.1, daily: 25 },
  { id: 'protein', amount: 11, daily: 50 },
  { id: 'salt', amount: 0.6, daily: 6 },
] as const;

const RECIPE: readonly RecipeStep[] = [
  { id: 'rub' },
  { id: 'rest', minutes: 30 },
  { id: 'roll', minutes: 12 },
  { id: 'fill', minutes: 25 },
];

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 25 },
  { stage: 'deep', minutes: 55 },
  { stage: 'light', minutes: 40 },
  { stage: 'dreams', minutes: 20 },
  { stage: 'awake', minutes: 10 },
  { stage: 'light', minutes: 55 },
  { stage: 'deep', minutes: 40 },
  { stage: 'light', minutes: 35 },
  { stage: 'dreams', minutes: 30 },
  { stage: 'awake', minutes: 15 },
  { stage: 'light', minutes: 60 },
  { stage: 'dreams', minutes: 35 },
  { stage: 'awake', minutes: 10 },
  { stage: 'light', minutes: 50 },
];

const Squats: FC = () => {
  const { workout: text } = useText(healthText);
  const [sets, setSets] = useState<readonly WorkoutSet[]>([
    { weight: 60, reps: 8, done: true, previous: { weight: 55, reps: 8 } },
    { weight: 80, reps: 5, done: true, previous: { weight: 75, reps: 5 } },
    { weight: 80, reps: 5, done: true, previous: { weight: 75, reps: 5 } },
    { weight: 85, reps: 5, done: false, previous: { weight: 80, reps: 5 } },
    { weight: 85, reps: 3, done: false, previous: { weight: 80, reps: 3 } },
  ]);

  return <SetTable title={text.title} unit={text.unit} sets={sets} onChange={setSets} />;
};

const PlumTart: FC = () => {
  const { tart: text } = useText(healthText);
  const [done, setDone] = useState<readonly string[]>(['rub']);
  const [seconds, setSeconds] = useState<Readonly<Record<string, number>>>({});
  const [running, setRunning] = useState<string | undefined>(undefined);
  const left = running === undefined ? 0 : (seconds[running] ?? 0);

  useEffect(() => {
    if (running === undefined || left === 0) return undefined;
    const tick = setTimeout(() => {
      setSeconds((others) => ({ ...others, [running]: left - 1 }));
    }, 1000);
    return (): void => clearTimeout(tick);
  }, [running, left]);

  const timer = ({ id, minutes = 0 }: RecipeStep): ChecklistItem<string>['action'] => {
    const remaining = seconds[id];
    const isRunning = running === id && left > 0;
    const clock =
      remaining === undefined
        ? text.minutes(minutes)
        : text.clock(Math.floor(remaining / 60), remaining % 60);
    return {
      label: remaining === 0 ? text.timeIsUp : clock,
      icon: isRunning ? 'pause' : 'stopwatch',
      onPress: (): void => {
        if (remaining === undefined || remaining === 0)
          setSeconds((others) => ({ ...others, [id]: minutes * 60 }));
        setRunning(isRunning ? undefined : id);
      },
    };
  };

  return (
    <Checklist
      label={text.name}
      value={done}
      onChange={setDone}
      items={RECIPE.map((step) => {
        const action = step.minutes === undefined ? undefined : timer(step);
        return {
          value: step.id,
          label: text.steps[step.id],
          ...(action !== undefined && { action }),
        };
      })}
    />
  );
};

const Granola: FC = () => {
  const { granola: text } = useText(healthText);
  const [portion, setPortion] = useState<Portion>('bowl');

  return (
    <NutritionLabel
      title={text.title}
      facts={FACTS.map(({ id, ...fact }) => ({
        ...fact,
        label: text[id],
        unit: id === 'energy' ? text.kcal : text.grams,
      }))}
      portions={[
        { value: 'bowl', label: text.bowl, size: 45 },
        { value: 'hundred', label: text.hundred, size: 100 },
      ]}
      value={portion}
      onChange={setPortion}
    />
  );
};

const Medicine: FC = () => {
  const { medicine: text } = useText(healthText);
  const [taken, setTaken] = useState<readonly string[]>(['levothyroxine', 'vitamin']);

  return (
    <>
      <MedicineDay
        groups={[
          {
            title: text.morning,
            icon: 'sunrise',
            doses: [
              { id: 'levothyroxine', ...text.levothyroxine, time: '07:30' },
              { id: 'vitamin', ...text.vitamin, time: '08:15' },
            ],
          },
          {
            title: text.evening,
            icon: 'moon',
            doses: [{ id: 'cetirizine', ...text.cetirizine, time: '21:00' }],
          },
        ]}
        value={taken}
        onChange={setTaken}
      />
      <Notice tone="note" icon="pill">
        {text.runningOut}
      </Notice>
    </>
  );
};

const Ibuprofen: FC = () => {
  const { dose: text } = useText(healthText);
  const [dose, setDose] = useState<DoseAmount<MealTime>>({
    tablets: 1.5,
    times: ['morning', 'night'],
  });

  return (
    <DoseField
      times={[
        { value: 'morning', label: text.morning },
        { value: 'midday', label: text.midday },
        { value: 'night', label: text.night },
      ]}
      value={dose}
      onChange={setDose}
      maxPerDay={4}
    />
  );
};

const Sore: FC = () => {
  const [view, setView] = useState<BodyView>('front');
  const [pains, setPains] = useState<Pains>({
    'front-left-knee': 'strong',
    'front-right-upper-arm': 'mild',
  });

  return <BodyMap view={view} onViewChange={setView} value={pains} onChange={setPains} />;
};

const Measures: FC = () => {
  const [units, setUnits] = useState<UnitSystem>('metric');
  const [size, setSize] = useState<BodySize>({ kg: 68, cm: 171 });

  return <BodyMeasures units={units} onUnitsChange={setUnits} value={size} onChange={setSize} />;
};

const HealthScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(healthText);
  const { ferritin, potassium } = text;

  return (
    <Page title={pages.health}>
      <Section title={text.workout.section}>
        <Squats />
      </Section>
      <Section title={text.medicine.title}>
        <Medicine />
      </Section>
      <Section title={text.dose.title}>
        <Ibuprofen />
      </Section>
      <Section title={text.sleep}>
        <SleepStages stages={NIGHT} from="23:10" />
      </Section>
      <Section title={ferritin.title}>
        <LabResult
          name={ferritin.name}
          value={22}
          unit={ferritin.unit}
          range={[30, 200]}
          scale={[0, 260]}
          note={ferritin.note}
        />
      </Section>
      <Section title={potassium.title}>
        <LabResult
          name={potassium.name}
          value={4.3}
          unit={potassium.unit}
          range={[3.5, 5.1]}
          scale={[2.5, 6]}
        />
      </Section>
      <Section title={text.pain}>
        <Sore />
      </Section>
      <Section title={text.size}>
        <Measures />
      </Section>
      <Section title={text.granola.section}>
        <Granola />
      </Section>
      <Section title={text.tart.title}>
        <PlumTart />
      </Section>
    </Page>
  );
};

export { HealthScreen as default };
