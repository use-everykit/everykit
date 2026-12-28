import { useState, type FC } from 'react';

import {
  BalanceHeader,
  ChangeLog,
  CodeBlock,
  Facts,
  FileTree,
  Invoice,
  PullQuote,
  Receipt,
  StickyTable,
  Table,
  TransactionList,
  useToast,
  type TableColumn,
  type TableSort,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, tablesText, useDigits, useFormats, useText } from '@/i18n';

const GLAZES = [
  { id: 'plum', kilos: 12, price: 24 },
  { id: 'oat', kilos: 3, price: 19 },
  { id: 'sea', kilos: 8, price: 27 },
] as const;

const TRAILS = [
  { id: 'ravine', km: 7.4, climb: 310 },
  { id: 'border', km: 18.2, climb: 540 },
  { id: 'lakes', km: 11.6, climb: 120 },
  { id: 'chapel', km: 9.1, climb: 760 },
] as const;

const WEEK: readonly string[] = [
  '2027-01-04',
  '2027-01-05',
  '2027-01-06',
  '2027-01-07',
  '2027-01-08',
  '2027-01-09',
];

const ROOMS = [
  { id: 'kitchen', degrees: [20.5, 21, 20.8, 19.9, 21.2, 22] },
  { id: 'attic', degrees: [16.1, 15.8, 17, 16.4, 15.2, 16.9] },
  { id: 'cellar', degrees: [12, 12.1, 12, 11.8, 11.9, 12] },
] as const;

const TRANSACTIONS = [
  { id: 'bakery', icon: 'bread', amount: -3.4, day: '2027-01-08' },
  { id: 'bus', icon: 'bus', amount: -12.5, day: '2027-01-08' },
  { id: 'pay', icon: 'briefcase', amount: 1904, day: '2027-01-06' },
  { id: 'power', icon: 'bolt', amount: -42, day: '2027-01-06' },
] as const;

const BOOKING: string = `const slot = await findSlot({
  room: 'kiln',
  after: '2027-01-14T09:00',
});

if (!slot) return waitingList(user);
await book(slot, user);`;

const Glazes: FC = () => {
  const { currency, glazes: text } = useText(tablesText);
  const { money, number } = useFormats();
  const columns: readonly TableColumn<(typeof GLAZES)[number]>[] = [
    { key: 'name', title: text.name, value: ({ id }) => text.names[id] },
    { key: 'left', title: text.left, value: ({ kilos }) => text.kilos(number(kilos)) },
    { key: 'price', title: text.price, value: ({ price }) => money(price, currency), align: 'end' },
  ];

  return <Table label={text.label} columns={columns} rows={GLAZES} />;
};

const Trails: FC = () => {
  const { trails: text } = useText(tablesText);
  const [sort, setSort] = useState<TableSort>({ key: 'km', direction: 'up' });
  const columns: readonly TableColumn<(typeof TRAILS)[number]>[] = [
    { key: 'name', title: text.name, value: ({ id }) => text.names[id], share: 1.6 },
    { key: 'km', title: text.km, value: ({ km }) => km },
    { key: 'climb', title: text.climb, value: ({ climb }) => climb },
  ];

  return (
    <Table label={text.label} columns={columns} rows={TRAILS} sort={sort} onSortChange={setSort} />
  );
};

const Rooms: FC = () => {
  const { rooms: text } = useText(tablesText);
  const { day, degrees } = useFormats();
  const columns: readonly TableColumn<(typeof ROOMS)[number]>[] = [
    { key: 'name', title: text.name, value: ({ id }) => text.names[id] },
    ...WEEK.map((date, index) => ({
      key: date,
      title: day(date, { weekday: 'short' }),
      value: (room: (typeof ROOMS)[number]): string => degrees(room.degrees[index] ?? 0),
    })),
  ];

  return <StickyTable label={text.label} columns={columns} rows={ROOMS} columnWidth={78} />;
};

const Balance: FC = () => {
  const { currency, balance: text } = useText(tablesText);
  const showToast = useToast();
  const [isHidden, setIsHidden] = useState<boolean>(false);

  return (
    <BalanceHeader
      title={text.title}
      amount={2318.4}
      currency={currency}
      hidden={isHidden}
      onHiddenChange={setIsHidden}
      actions={[
        { label: text.topUp, icon: 'plus', onPress: () => showToast(text.opensBank) },
        { label: text.send, icon: 'send', onPress: () => showToast(text.asksWho) },
      ]}
      pockets={[
        { label: text.rent, amount: 760 },
        { label: text.bike, amount: 145 },
      ]}
    />
  );
};

const PianoInvoice: FC = () => {
  const { currency, invoice: text } = useText(tablesText);
  const digits = useDigits();
  const showToast = useToast();
  const [isPaid, setIsPaid] = useState<boolean>(false);

  return (
    <Invoice
      number={digits('118')}
      detail={text.detail}
      status={
        isPaid
          ? { label: text.paid, tone: 'good', icon: 'check' }
          : { label: text.daysLeft, tone: 'warn', icon: 'clock' }
      }
      lines={[
        { label: text.tuning, amount: 240 },
        { label: text.string, amount: 38 },
        { label: text.tax, amount: 63.94 },
      ]}
      total={341.94}
      currency={currency}
      due="2027-01-15"
      onDownload={() => showToast(text.saved, { icon: 'check' })}
      onPay={isPaid ? undefined : (): void => setIsPaid(true)}
    />
  );
};

const Files: FC = () => {
  const { files: text } = useText(tablesText);
  const { number } = useFormats();
  const [open, setOpen] = useState<readonly string[]>(['house', 'plans']);
  const [file, setFile] = useState<string>('kitchen');
  const megabytes = (size: number): string => text.megabytes(number(size));
  const kilobytes = (size: number): string => text.kilobytes(number(size));

  return (
    <FileTree
      label={text.title}
      nodes={[
        {
          id: 'house',
          name: text.house,
          children: [
            {
              id: 'plans',
              name: text.plans,
              children: [
                { id: 'kitchen', name: 'kitchen-v3.pdf', detail: megabytes(2.1) },
                {
                  id: 'measurements',
                  name: 'measurements.txt',
                  icon: 'file-text',
                  detail: kilobytes(4),
                },
              ],
            },
            { id: 'contract', name: 'contract-signed.pdf', detail: kilobytes(640) },
            { id: 'door', name: 'front-door.jpg', icon: 'image', detail: megabytes(3.8) },
          ],
        },
        {
          id: 'taxes',
          name: text.taxes,
          children: [
            { id: 'receipts', name: 'receipts.zip', icon: 'archive', detail: megabytes(18) },
          ],
        },
      ]}
      open={open}
      onOpenChange={setOpen}
      value={file}
      onChange={setFile}
    />
  );
};

const TablesScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(tablesText);
  const { receipt, changes } = text;
  const showToast = useToast();

  return (
    <Page title={pages.tables}>
      <Section title={text.glazes.title}>
        <Glazes />
      </Section>
      <Section title={text.trails.title}>
        <Trails />
      </Section>
      <Section title={text.rooms.title}>
        <Rooms />
      </Section>
      <Section title={text.balance.section}>
        <Balance />
      </Section>
      <Section title={text.transactions.title}>
        <TransactionList
          items={TRANSACTIONS.map((item) => ({ ...item, ...text.transactions.items[item.id] }))}
          currency={text.currency}
          today="2027-01-08"
          onPress={() => showToast(text.transactions.opens)}
        />
      </Section>
      <Section title={receipt.title}>
        <Receipt
          lines={[
            { label: receipt.cups, amount: 36 },
            { label: receipt.bowl, amount: 32 },
            { label: receipt.discount, amount: -4 },
          ]}
          total={64}
          currency={text.currency}
        />
      </Section>
      <Section title={text.invoice.title}>
        <PianoInvoice />
      </Section>
      <Section title={text.facts.title}>
        <Facts items={text.facts.items} />
      </Section>
      <Section title={text.quote.title}>
        <PullQuote by={text.quote.by}>{text.quote.text}</PullQuote>
      </Section>
      <Section title={text.files.title}>
        <Files />
      </Section>
      <Section title={text.code.title}>
        <CodeBlock
          title="booking.ts"
          code={BOOKING}
          highlightLines={[3]}
          onCopy={() => showToast(text.code.copied, { icon: 'check' })}
        />
      </Section>
      <Section title={changes.title}>
        <ChangeLog
          releases={[
            {
              version: changes.current,
              date: '2026-12-18',
              changes: [
                { kind: 'new', text: changes.scan },
                { kind: 'better', text: changes.search },
                { kind: 'fixed', text: changes.folders },
              ],
            },
            {
              version: changes.previous,
              date: '2026-12-02',
              changes: [{ kind: 'fixed', text: changes.bin }],
            },
          ]}
        />
      </Section>
    </Page>
  );
};

export { TablesScreen as default };
