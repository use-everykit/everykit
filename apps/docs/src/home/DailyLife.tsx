import { useState, type FC } from 'react';

import {
  BillSplit,
  BoardColumn,
  MatchScore,
  MedicineDay,
  SleepStages,
  Standings,
  type BillDish,
  type BoardTask,
  type Diner,
  type DoseGroup,
  type LeagueTeam,
  type SleepSpan,
  type WhoHadWhat,
} from '@everykit/ui';

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 28 },
  { stage: 'deep', minutes: 60 },
  { stage: 'light', minutes: 40 },
  { stage: 'dreams', minutes: 20 },
  { stage: 'light', minutes: 45 },
  { stage: 'deep', minutes: 40 },
  { stage: 'awake', minutes: 10 },
  { stage: 'light', minutes: 60 },
  { stage: 'dreams', minutes: 55 },
];

const DOSES: readonly DoseGroup[] = [
  {
    title: 'Morning',
    icon: 'sunrise',
    doses: [
      { id: 'iron', name: 'Iron 50 mg', detail: '1 tablet, before breakfast', time: '07:00' },
      { id: 'vitamin', name: 'Vitamin D', detail: '2 drops', time: '08:30' },
    ],
  },
];

const TEAMS: readonly LeagueTeam[] = [
  { id: 'riverside', name: 'Riverside', played: 18, goalDifference: 21, points: 41 },
  { id: 'eastgate', name: 'Eastgate', played: 18, goalDifference: 14, points: 37 },
  { id: 'oldtown', name: 'Old Town', played: 17, goalDifference: 0, points: 24 },
  { id: 'millpond', name: 'Millpond', played: 18, goalDifference: -9, points: 17 },
];

const TASKS: readonly BoardTask[] = [
  { id: 'posters', title: 'Print the posters', person: { name: 'Leila Amrani' }, due: 'Tuesday' },
  { id: 'stage', title: 'Book the small stage', person: { name: 'Jakob Holm', variant: 'accent' } },
];

const DINERS: readonly Diner[] = [
  { id: 'maya', name: 'Maya' },
  { id: 'oscar', name: 'Oscar' },
];

const DISHES: readonly BillDish[] = [
  { id: 'dumplings', name: 'Dumplings', price: 9.5 },
  { id: 'noodles', name: 'Fried noodles', price: 13 },
  { id: 'tea', name: 'Pot of tea', price: 6 },
];

const Medicine: FC = () => {
  const [taken, setTaken] = useState<readonly string[]>(['iron']);

  return <MedicineDay groups={DOSES} value={taken} onChange={setTaken} />;
};

const Board: FC = () => {
  const [done, setDone] = useState<readonly string[]>([]);

  return (
    <BoardColumn
      title="In progress"
      limit={3}
      empty="Everything is done"
      cards={TASKS.filter(({ id }) => !done.includes(id))}
      moves={[{ value: 'done', label: 'Done', icon: 'check' }]}
      onMove={(id) => setDone([...done, id])}
    />
  );
};

const Bill: FC = () => {
  const [shares, setShares] = useState<WhoHadWhat>({
    dumplings: ['maya', 'oscar'],
    noodles: ['maya'],
    tea: ['oscar'],
  });

  return (
    <BillSplit people={DINERS} dishes={DISHES} currency="EUR" value={shares} onChange={setShares} />
  );
};

const DailyLife: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <SleepStages from="22:50" stages={NIGHT} />
      <Medicine />
    </div>
    <div className="showcase-column">
      <MatchScore
        minute={67}
        home={{
          name: 'Eastgate',
          score: 2,
          goals: [
            { minute: 18, player: 'Marta Lindqvist' },
            { minute: 61, player: 'Joy Adeyemi' },
          ],
        }}
        away={{ name: 'Old Town', score: 1, goals: [{ minute: 43, player: 'Clara Benz' }] }}
      />
      <Standings
        label="City league, spring season"
        teams={TEAMS}
        promote={1}
        relegate={1}
        highlight="eastgate"
      />
    </div>
    <div className="showcase-column">
      <Board />
      <Bill />
    </div>
  </div>
);

export { DailyLife };
