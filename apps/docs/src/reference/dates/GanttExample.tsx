import { type FC } from 'react';

import { Gantt } from '@everykit/ui';

const GanttExample: FC = () => (
  <Gantt
    start="2027-03-01"
    weeks={6}
    today="2027-03-18"
    tasks={[
      { id: 'survey', name: 'Survey the roof', from: '2027-03-01', until: '2027-03-05', done: 1 },
      { id: 'permit', name: 'Get the permit', from: '2027-03-04', until: '2027-03-16', done: 1 },
      { id: 'frame', name: 'Mount the rails', from: '2027-03-15', until: '2027-03-24', done: 0.4 },
      { id: 'panels', name: 'Fit the panels', from: '2027-03-25', until: '2027-04-02', done: 0 },
      { id: 'grid', name: 'Connect to the grid', from: '2027-04-05', until: '2027-04-09', done: 0 },
    ]}
  />
);

export { GanttExample };
