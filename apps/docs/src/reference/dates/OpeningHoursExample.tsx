import { type FC } from 'react';

import { OpeningHours, type TimeRange, type WeekHours } from '@everykit/ui';

const WITH_LUNCH_BREAK: readonly TimeRange[] = [
  { from: '08:30', until: '12:30' },
  { from: '14:00', until: '18:00' },
];

const PHARMACY: WeekHours = {
  mon: WITH_LUNCH_BREAK,
  tue: WITH_LUNCH_BREAK,
  wed: [{ from: '08:30', until: '12:30' }],
  thu: WITH_LUNCH_BREAK,
  fri: WITH_LUNCH_BREAK,
  sat: [{ from: '09:00', until: '13:00' }],
  sun: [],
};

const OpeningHoursExample: FC = () => <OpeningHours hours={PHARMACY} now="2027-01-14T13:10" />;

export { OpeningHoursExample };
