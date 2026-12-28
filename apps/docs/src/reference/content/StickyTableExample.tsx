import { type FC } from 'react';

import { StickyTable, type TableColumn } from '@everykit/ui';

interface Team {
  readonly name: string;
  readonly quarters: readonly number[];
}

const TEAMS: readonly Team[] = [
  { name: 'Harbor', quarters: [22, 18, 27, 31] },
  { name: 'Northside', quarters: [25, 25, 14, 20] },
  { name: 'Old Mill', quarters: [17, 23, 21, 19] },
];

const pointsIn = (quarter: number): TableColumn<Team> => ({
  key: `q${quarter}`,
  title: `Quarter ${quarter}`,
  value: ({ quarters }) => quarters[quarter - 1] ?? 0,
});

const COLUMNS: readonly TableColumn<Team>[] = [
  { key: 'name', title: 'Team', value: ({ name }) => name },
  ...[1, 2, 3, 4].map(pointsIn),
  { key: 'total', title: 'Total', value: ({ quarters }) => quarters.reduce((a, b) => a + b, 0) },
];

const StickyTableExample: FC = () => (
  <StickyTable label="Points by quarter" columns={COLUMNS} rows={TEAMS} columnWidth={96} />
);

export { StickyTableExample };
