import { fireEvent, render, screen } from '@testing-library/react-native';

import { AvatarGroup } from '../AvatarGroup';
import { BadgeShelf } from '../BadgeShelf';
import { BalanceHeader } from '../BalanceHeader';
import { Checklist } from '../Checklist';
import { FileTree } from '../FileTree';
import { FoldOut } from '../FoldOut';
import { Invoice } from '../Invoice';
import { ListItem } from '../ListItem';
import { NotificationList } from '../NotificationList';
import { PhotoGrid } from '../PhotoGrid';
import { PlanCompare } from '../PlanCompare';
import { StampCard } from '../StampCard';
import { SwipeRow } from '../SwipeRow';
import { Table } from '../Table';
import { type TableColumn, type TableSort } from '../tableRows';
import { Timeline } from '../Timeline';

describe('AvatarGroup', () => {
  it('counts the people that do not fit', async () => {
    const people = ['Ines', 'Farah', 'Yuki', 'Omar', 'Ana'].map((name) => ({ name }));
    await render(<AvatarGroup people={people} max={3} />);
    expect(screen.getAllByRole('img')).toHaveLength(4);
    expect(screen.getByRole('img', { name: '2 more' })).toBeOnTheScreen();
  });

  it('counts nobody when everyone fits', async () => {
    await render(<AvatarGroup people={[{ name: 'Ines' }, { name: 'Farah' }]} max={2} />);
    expect(screen.getAllByRole('img')).toHaveLength(2);
  });
});

describe('PhotoGrid', () => {
  it('says how many photos are behind the last one', async () => {
    const onPressPhoto = jest.fn<void, [string]>();
    const photos = ['Vase', 'Cup', 'Bowl', 'Jug'].map((label) => ({
      id: label.toLowerCase(),
      label,
      picture: null,
    }));
    await render(<PhotoGrid photos={photos} onPressPhoto={onPressPhoto} />);
    expect(screen.queryByRole('button', { name: 'Jug' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Bowl, 1 more' }));
    expect(onPressPhoto).toHaveBeenCalledWith('bowl');
  });
});

describe('SwipeRow', () => {
  const remove = jest.fn<void, []>();
  const onOpenChange = jest.fn<void, [boolean]>();
  const actions = [{ label: 'Remove', icon: 'trash', onPress: remove }] as const;

  it('opens without a swipe', async () => {
    await render(
      <SwipeRow label="Oat plate" actions={actions} open={false} onOpenChange={onOpenChange}>
        <ListItem title="Oat plate" />
      </SwipeRow>,
    );
    expect(screen.queryByRole('button', { name: 'Oat plate: Remove' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Oat plate: More' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('shows its actions while open', async () => {
    await render(
      <SwipeRow label="Oat plate" actions={actions} open onOpenChange={onOpenChange}>
        <ListItem title="Oat plate" />
      </SwipeRow>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Oat plate: Remove' }));
    expect(remove).toHaveBeenCalledTimes(1);
  });
});

describe('FoldOut', () => {
  it('shows the text of what is open, and opens another beside it', async () => {
    const onChange = jest.fn<void, [readonly ('oven' | 'broken')[]]>();
    await render(
      <FoldOut
        value={['oven']}
        onChange={onChange}
        items={[
          { value: 'oven', title: 'Can it go in the oven?', text: 'Up to 220 degrees.' },
          { value: 'broken', title: 'What if it breaks?', text: 'Send a photo.' },
        ]}
      />,
    );
    expect(screen.getByText('Up to 220 degrees.')).toBeOnTheScreen();
    expect(screen.queryByText('Send a photo.')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: /breaks/, expanded: false }));
    expect(onChange).toHaveBeenCalledWith(['oven', 'broken']);
  });
});

describe('Timeline', () => {
  it('says how far each step is', async () => {
    await render(
      <Timeline
        current="kiln"
        steps={[
          { id: 'ordered', title: 'Ordered', time: 'Fri' },
          { id: 'kiln', title: 'In the kiln' },
          { id: 'door', title: 'At your door' },
        ]}
      />,
    );
    expect(screen.getByLabelText('Ordered, Fri, Done')).toBeOnTheScreen();
    expect(screen.getByLabelText('In the kiln, In progress')).toBeOnTheScreen();
    expect(screen.getByLabelText('At your door, Not done')).toBeOnTheScreen();
  });
});

describe('Checklist', () => {
  it('ticks off a step without starting its timer', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    const startTimer = jest.fn<void, []>();
    await render(
      <Checklist
        label="Plum tart"
        value={['rub']}
        onChange={onChange}
        items={[
          { value: 'rub', label: 'Rub the butter in' },
          {
            value: 'rest',
            label: 'Rest it',
            action: { label: '30 min', icon: 'stopwatch', onPress: startTimer },
          },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Rest it', checked: false }));
    expect(onChange).toHaveBeenLastCalledWith(['rub', 'rest']);
    expect(startTimer).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Rub the butter in' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('PlanCompare', () => {
  it('chooses a plan and puts what it has into words', async () => {
    const onChange = jest.fn<void, ['solo' | 'duo']>();
    await render(
      <PlanCompare
        label="Plan"
        value="solo"
        onChange={onChange}
        plans={[
          { value: 'solo', name: 'Solo', price: '€0' },
          { value: 'duo', name: 'Duo', price: '€6' },
        ]}
        features={[{ label: 'Photos', plans: { solo: false, duo: true } }]}
      />,
    );
    expect(screen.getByRole('img', { name: 'Solo: No' })).toBeOnTheScreen();
    expect(screen.getByRole('img', { name: 'Duo: Yes' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: 'Duo, €6' }));
    expect(onChange).toHaveBeenCalledWith('duo');
  });
});

describe('BadgeShelf', () => {
  it('explains the chosen badge', async () => {
    const onChange = jest.fn<void, ['owl' | 'coast']>();
    await render(
      <BadgeShelf
        label="Badges"
        value="owl"
        onChange={onChange}
        badges={[
          { value: 'owl', label: 'Night owl', icon: 'moon', detail: 'Two walks.', earned: true },
          { value: 'coast', label: 'Coast', icon: 'route', detail: '182 km.', earned: false },
        ]}
      />,
    );
    expect(screen.getByText('Two walks.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: 'Coast, Not done' }));
    expect(onChange).toHaveBeenCalledWith('coast');
  });
});

describe('StampCard', () => {
  it('numbers the empty places and keeps the last one for the gift', async () => {
    await render(<StampCard title="Forno" detail="4 more" icon="bread" stamps={3} goal={7} />);
    expect(screen.getByRole('img', { name: '3 of 7' })).toBeOnTheScreen();
    expect(screen.queryByText('3')).toBeNull();
    expect(screen.getByText('6')).toBeOnTheScreen();
    expect(screen.queryByText('7')).toBeNull();
  });
});

describe('BalanceHeader', () => {
  it('hides the pockets with the balance', async () => {
    const onHiddenChange = jest.fn<void, [boolean]>();
    await render(
      <BalanceHeader
        title="Everyday"
        amount={2318.4}
        currency="EUR"
        hidden
        onHiddenChange={onHiddenChange}
        pockets={[{ label: 'Rent', amount: 760 }]}
      />,
    );
    expect(screen.queryByText(/€/)).toBeNull();
    expect(screen.getAllByText('Hidden')).toHaveLength(2);
    await fireEvent.press(screen.getByRole('button', { name: 'Show amounts' }));
    expect(onHiddenChange).toHaveBeenCalledWith(false);
  });
});

describe('Invoice', () => {
  it('stops asking for money once it is paid', async () => {
    const invoice = {
      number: '118',
      detail: 'Nadia Rahimi',
      status: { label: 'Paid', tone: 'good' },
      lines: [{ label: 'Tuning', amount: 240 }],
      total: 240,
      currency: 'EUR',
      due: '2027-01-15',
      onDownload: jest.fn<void, []>(),
    } as const;
    await render(<Invoice {...invoice} onPay={jest.fn<void, []>()} />);
    expect(screen.getByText('By January 15')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Pay now' })).toBeOnTheScreen();
    await screen.rerender(<Invoice {...invoice} />);
    expect(screen.queryByText('By January 15')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Pay now' })).toBeNull();
  });
});

interface Walk {
  readonly name: string;
  readonly km: number;
}

const WALK_COLUMNS: readonly TableColumn<Walk>[] = [
  { key: 'name', title: 'Walk', value: ({ name }) => name },
  { key: 'km', title: 'km', value: ({ km }) => km },
];

describe('Table', () => {
  it('sorts by the title that is pressed', async () => {
    const onSortChange = jest.fn<void, [TableSort]>();
    await render(
      <Table
        label="Walks"
        columns={WALK_COLUMNS}
        rows={[
          { name: 'Two lakes', km: 11.6 },
          { name: 'Ravine loop', km: 7.4 },
        ]}
        sort={{ key: 'km', direction: 'up' }}
        onSortChange={onSortChange}
      />,
    );
    const rows = screen.getAllByLabelText(/^Walk: /);
    expect(rows[0]).toHaveProp('aria-label', 'Walk: Ravine loop, km: 7.4');
    await fireEvent.press(screen.getByRole('button', { name: /^km, sorted from low/ }));
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'km', direction: 'down' });
  });
});

describe('FileTree', () => {
  it('shows what is inside an open folder only', async () => {
    const onOpenChange = jest.fn<void, [readonly string[]]>();
    const onChange = jest.fn<void, [string]>();
    await render(
      <FileTree
        label="Files"
        nodes={[
          { id: 'house', name: 'House', children: [{ id: 'plan', name: 'plan.pdf' }] },
          { id: 'taxes', name: 'Taxes', children: [{ id: 'zip', name: 'receipts.zip' }] },
        ]}
        open={['house']}
        onOpenChange={onOpenChange}
        value={undefined}
        onChange={onChange}
      />,
    );
    expect(screen.queryByText('receipts.zip')).toBeNull();
    await fireEvent.press(screen.getByLabelText('Taxes'));
    expect(onOpenChange).toHaveBeenCalledWith(['house', 'taxes']);
    await fireEvent.press(screen.getByLabelText('plan.pdf'));
    expect(onChange).toHaveBeenCalledWith('plan');
  });
});

describe('NotificationList', () => {
  it('offers to read everything only while something is unread', async () => {
    const onReadAll = jest.fn<void, []>();
    const item = { id: 'ama', icon: 'chat', title: 'Ama replied', detail: 'Sunday' } as const;
    const list = { title: 'New', onPress: jest.fn<void, [string]>(), onReadAll };
    await render(<NotificationList {...list} items={[{ ...item, unread: true }]} />);
    expect(screen.getByRole('img', { name: 'Unread' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Mark all as read' }));
    expect(onReadAll).toHaveBeenCalledTimes(1);
    await screen.rerender(<NotificationList {...list} items={[{ ...item, unread: false }]} />);
    expect(screen.queryByRole('button', { name: 'Mark all as read' })).toBeNull();
  });
});
