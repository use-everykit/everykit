import { fireEvent, render, screen } from '@testing-library/react-native';

import { ActivityGrid } from '../ActivityGrid';
import { BarChart } from '../BarChart';
import { CategoryBars } from '../CategoryBars';
import { DotPairs } from '../DotPairs';
import { Funnel } from '../Funnel';
import { GapChart } from '../GapChart';
import { Gauge } from '../Gauge';
import { GoalRings } from '../GoalRings';
import { LineChart } from '../LineChart';
import { PriceHistory } from '../PriceHistory';
import { ProgressRing } from '../ProgressRing';
import { RatingBreakdown } from '../RatingBreakdown';
import { ScaleBar } from '../ScaleBar';
import { SmallMultiples } from '../SmallMultiples';
import { SplitBar } from '../SplitBar';
import { StackedBars } from '../StackedBars';
import { StorageBar } from '../StorageBar';

const swipe = async (actionName: 'increment' | 'decrement'): Promise<void> => {
  await fireEvent(screen.getByRole('slider'), 'accessibilityAction', {
    nativeEvent: { actionName },
  });
};

describe('LineChart', () => {
  it('reads the chosen point and stops at the last one', async () => {
    const onChange = jest.fn<void, [number]>();
    const chart = {
      label: 'Water',
      data: [
        { label: 'Friday', value: 104 },
        { label: 'Saturday', value: 186 },
      ],
      onChange,
      format: (litres: number): string => `${litres} litres`,
      axis: ['Fri', 'Sat'],
    };
    await render(<LineChart {...chart} value={0} />);
    expect(screen.getByRole('slider', { name: 'Water' })).toHaveAccessibilityValue({
      text: '104 litres, Friday',
    });
    await swipe('increment');
    expect(onChange).toHaveBeenLastCalledWith(1);
    onChange.mockClear();
    await screen.rerender(<LineChart {...chart} value={1} />);
    expect(screen.getByText('186 litres')).toBeOnTheScreen();
    await swipe('increment');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('PriceHistory', () => {
  it("finds the lowest price and today's", async () => {
    await render(
      <PriceHistory
        name="Trail shoes"
        currency="EUR"
        prices={[
          { day: '2026-11-14', price: 79 },
          { day: '2026-11-21', price: 64 },
          { day: '2026-11-28', price: 71 },
        ]}
        value={0}
        onChange={jest.fn<void, [number]>()}
      />,
    );
    expect(screen.getByText('Trail shoes on November 14')).toBeOnTheScreen();
    expect(
      screen.getByText(/lowest was €64, on November 21\. Today it costs €71/),
    ).toBeOnTheScreen();
  });
});

describe('ActivityGrid', () => {
  it('moves to the week before', async () => {
    const onChange = jest.fn<void, [number]>();
    await render(
      <ActivityGrid
        label="Runs"
        weeks={[
          { title: '15 km', detail: '1 run', days: [0, 0, 0, 0, 0, 0, 2] },
          { title: '5 km', detail: 'a short one', days: [0, 1, 0, 0, 0, 0, 0] },
        ]}
        value={1}
        onChange={onChange}
        levels={['Rest', 'Short', 'Long']}
        axis={['May', 'June']}
      />,
    );
    await swipe('decrement');
    expect(onChange).toHaveBeenCalledWith(0);
  });
});

describe('StackedBars', () => {
  it('adds up the bars and lists the parts of the chosen one', async () => {
    const onChange = jest.fn<void, ['nov' | 'dec']>();
    await render(
      <StackedBars
        label="Sales"
        parts={['Bread', 'Cake']}
        bars={[
          { value: 'nov', label: 'Nov', amounts: [840, 440] },
          { value: 'dec', label: 'Dec', amounts: [1140, 780] },
        ]}
        value="dec"
        onChange={onChange}
      />,
    );
    expect(screen.getByLabelText('Cake: 780')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: 'Nov, 1,280' }));
    expect(onChange).toHaveBeenCalledWith('nov');
  });
});

describe('RatingBreakdown', () => {
  it('counts one rating as one', async () => {
    await render(
      <RatingBreakdown
        label="Reviews"
        counts={[0, 0, 0, 1, 0]}
        value={undefined}
        onChange={jest.fn<void, [number | undefined]>()}
      />,
    );
    expect(screen.getByText('1 rating')).toBeOnTheScreen();
  });

  it('chooses a number of stars and lets go of it again', async () => {
    const onChange = jest.fn<void, [number | undefined]>();
    const counts = [9, 5, 14, 61, 212];
    await render(<RatingBreakdown label="Reviews" counts={counts} value={4} onChange={onChange} />);
    expect(screen.getByText('4.5')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: '5 stars, 212 ratings' }));
    expect(onChange).toHaveBeenLastCalledWith(5);
    await fireEvent.press(screen.getByRole('radio', { name: '4 stars, 61 ratings' }));
    expect(onChange).toHaveBeenLastCalledWith(undefined);
  });
});

describe('StorageBar', () => {
  it('works out what is free and offers to make room', async () => {
    const remove = jest.fn<void, []>();
    await render(
      <StorageBar
        total={128}
        format={(size) => `${size} GB`}
        parts={[
          { label: 'Photos', size: 91 },
          { label: 'Old backups', size: 14, action: { label: 'Delete', onPress: remove } },
        ]}
      />,
    );
    expect(screen.getByText('23 GB free')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Old backups: Delete' }));
    expect(remove).toHaveBeenCalledTimes(1);
  });
});

describe('charts in words', () => {
  it('says every value of a bar chart', async () => {
    const days = [
      { label: 'Mo', value: 34 },
      { label: 'Tu', value: 48 },
    ];
    await render(<BarChart label="Visitors" data={days} highlight="Tu" />);
    expect(screen.getByRole('img', { name: 'Visitors: Mo 34, Tu 48' })).toBeOnTheScreen();
  });

  it('shows the share of each part', async () => {
    const parts = [
      { label: 'Table', value: 3 },
      { label: 'Plants', value: 1 },
    ];
    await render(<SplitBar label="Rent" parts={parts} />);
    expect(screen.getByLabelText('Table: 75%')).toBeOnTheScreen();
  });

  it('says how far a category is from its limit', async () => {
    await render(
      <CategoryBars
        items={[
          { label: 'Groceries', icon: 'carrot', amount: 412, limit: 450 },
          { label: 'Eating out', icon: 'bread', amount: 186, limit: 120 },
        ]}
      />,
    );
    expect(screen.getByText('38 left of 450')).toBeOnTheScreen();
    expect(screen.getByText('66 over the limit')).toBeOnTheScreen();
  });

  it('counts who stopped at each step', async () => {
    const steps = [
      { label: 'Opened', count: 1840 },
      { label: 'Sent', count: 512 },
    ];
    await render(<Funnel steps={steps} />);
    expect(screen.getByLabelText('Opened: 1,840, 1,328 stopped here')).toBeOnTheScreen();
    expect(screen.getByLabelText('Sent: 512')).toBeOnTheScreen();
  });

  it('compares then and now', async () => {
    await render(
      <DotPairs
        title="Swimmers"
        names={{ from: '2021', to: '2026' }}
        pairs={[{ label: 'Oak Lane', from: 41, to: 68 }]}
        max={100}
      />,
    );
    expect(screen.getByLabelText('Oak Lane: 41 to 68')).toBeOnTheScreen();
  });

  it('names only the gaps there are', async () => {
    await render(
      <GapChart
        title="Over"
        detail="Week 2"
        plan={[0, 10, 20]}
        actual={[0, 14]}
        axis={['Start', 'End']}
        names={{ plan: 'Plan 20', actual: 'Spent 14' }}
      />,
    );
    expect(screen.getByRole('img', { name: 'Spent 14, Plan 20' })).toBeOnTheScreen();
    expect(screen.getByText('Over plan')).toBeOnTheScreen();
    expect(screen.queryByText('Under plan')).toBeNull();
  });

  it('puts a value in its band', async () => {
    const bands = [
      { label: 'Below range', until: 30, tone: 'warn' },
      { label: 'In range', until: 200, tone: 'good' },
    ] as const;
    await render(<ScaleBar label="Ferritin" value={29} bands={bands} />);
    expect(screen.getByText('Below range')).toBeOnTheScreen();
    await screen.rerender(<ScaleBar label="Ferritin" value={30} bands={bands} />);
    expect(screen.getByText('In range')).toBeOnTheScreen();
    await screen.rerender(<ScaleBar label="Ferritin" value={240} bands={bands} />);
    expect(screen.getByText('In range')).toBeOnTheScreen();
  });

  it('reads the value of a gauge with its unit', async () => {
    await render(
      <Gauge
        label="Pressure"
        value={1.4}
        max={3}
        good={[1, 2]}
        format={(bar) => `${bar} bar`}
        detail="Fine"
      />,
    );
    expect(screen.getByLabelText('Pressure')).toHaveAccessibilityValue({ text: '1.4 bar, Fine' });
  });

  it('keeps a ring within a full circle', async () => {
    await render(<ProgressRing label="Plan" value={1.3} />);
    expect(screen.getByText('100%')).toBeOnTheScreen();
  });

  it('tells which goal belongs to which ring', async () => {
    await render(
      <GoalRings
        goals={[
          { label: 'Walk', icon: 'walk', value: 6, goal: 8, text: '6 of 8 km' },
          { label: 'Stand', icon: 'user', value: 9, goal: 10, text: '9 of 10 h' },
        ]}
      />,
    );
    expect(screen.getByLabelText('9 of 10 h, Stand, middle ring')).toBeOnTheScreen();
  });

  it('reads the highest value of a small chart aloud', async () => {
    await render(<SmallMultiples charts={[{ label: 'Bergen', values: [240, 290, 134] }]} />);
    expect(screen.getByRole('img', { name: 'Bergen, up to 290' })).toBeOnTheScreen();
  });
});
