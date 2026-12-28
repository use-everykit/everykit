import { useState, type FC } from 'react';

import {
  BillSplit,
  BoardColumn,
  BookProgress,
  FamilyTree,
  FaqSearch,
  JobPost,
  SavingsGoal,
  SharedCosts,
  useToast,
  type BoardTask,
  type WhoHadWhat,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, useFormats, useText, workText } from '@/i18n';

type Column = 'waiting' | 'repair' | 'fixed';

const RepairCafe: FC = () => {
  const { board: text } = useText(workText);
  const [columns, setColumns] = useState<Readonly<Record<string, Column>>>({});
  const repairs: readonly BoardTask[] = [
    {
      id: 'accordion',
      title: text.accordion.title,
      person: { name: text.accordion.person },
      due: text.accordion.due,
    },
    {
      id: 'lamp',
      title: text.lamp.title,
      person: { name: text.lamp.person, variant: 'accent' },
      due: text.lamp.due,
    },
    { id: 'toaster', title: text.toaster.title, person: { name: text.toaster.person } },
  ];
  const cardsIn = (column: Column): readonly BoardTask[] =>
    repairs.filter(({ id }) => (columns[id] ?? 'repair') === column);
  const move = (id: string, column: Column): void => setColumns({ ...columns, [id]: column });

  return (
    <>
      <BoardColumn
        title={text.inRepair}
        limit={3}
        cards={cardsIn('repair')}
        moves={[
          { value: 'waiting', label: text.waiting, icon: 'clock' },
          { value: 'fixed', label: text.fixed, icon: 'check' },
        ]}
        onMove={move}
        empty={text.benchEmpty}
      />
      <BoardColumn
        title={text.waiting}
        cards={cardsIn('waiting')}
        moves={[{ value: 'repair', label: text.partsAreHere, icon: 'tools' }]}
        onMove={move}
        empty={text.nothingWaiting}
      />
    </>
  );
};

const NightBaker: FC = () => {
  const { currency, job: text } = useText(workText);
  const { day, money } = useFormats();
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [hasApplied, setHasApplied] = useState<boolean>(false);

  return (
    <JobPost
      title={text.title}
      company={text.company}
      facts={[
        { term: text.pay, detail: text.perHour(money(16.5, currency)) },
        { term: text.hours, detail: text.perWeek },
      ]}
      text={text.text}
      note={text.note(day('2027-01-24'))}
      saved={isSaved}
      onSavedChange={setIsSaved}
      applied={hasApplied}
      onApply={() => setHasApplied(true)}
    />
  );
};

const Family: FC = () => {
  const { family: text } = useText(workText);
  const showToast = useToast();

  return (
    <FamilyTree
      label={text.label}
      root={{
        people: [
          { id: 'rosa', name: text.rosa },
          { id: 'aldo', name: text.aldo },
        ],
        children: [
          {
            people: [
              { id: 'livia', name: text.livia, variant: 'primary' },
              { id: 'jun', name: text.jun },
            ],
            children: [{ people: [{ id: 'mei', name: text.mei, variant: 'accent' }] }],
          },
          { people: [{ id: 'enzo', name: text.enzo, variant: 'primary' }] },
        ],
      }}
      onPressPerson={() => showToast(text.opens)}
    />
  );
};

const LargeFamily: FC = () => {
  const { largeFamily: text } = useText(workText);

  return (
    <FamilyTree
      label={text.label}
      root={{
        people: [{ id: 'edith', name: text.edith }],
        children: [
          { people: [{ id: 'piet', name: text.piet, variant: 'primary' }] },
          {
            people: [
              { id: 'anke', name: text.anke, variant: 'primary' },
              { id: 'joao', name: text.joao },
            ],
            children: [
              { people: [{ id: 'finn', name: text.finn, variant: 'accent' }] },
              { people: [{ id: 'noor', name: text.noor, variant: 'accent' }] },
              { people: [{ id: 'ilse', name: text.ilse, variant: 'accent' }] },
            ],
          },
          { people: [{ id: 'bram', name: text.bram, variant: 'primary' }] },
        ],
      }}
    />
  );
};

const Kayak: FC = () => {
  const { currency, savings: text } = useText(workText);
  const [saved, setSaved] = useState<number>(640);

  return (
    <SavingsGoal
      name={text.name}
      saved={saved}
      goal={900}
      currency={currency}
      perMonth={65}
      quickAdd={[10, 25, 50]}
      onAdd={(amount) => setSaved(saved + amount)}
    />
  );
};

const Cabin: FC = () => {
  const { currency, cabin: text } = useText(workText);
  const { money } = useFormats();
  const [isPaid, setIsPaid] = useState<boolean>(false);

  return (
    <SharedCosts
      title={text.title}
      detail={text.spent(money(486, currency))}
      currency={currency}
      balances={[
        {
          id: 'kofi',
          person: { name: text.kofi.name, variant: 'accent' },
          detail: text.kofi.detail,
          amount: 32.5,
        },
        {
          id: 'signe',
          person: { name: text.signe.name, variant: 'primary' },
          detail: text.signe.detail,
          amount: -61,
          settled: isPaid,
        },
      ]}
      onSettle={() => setIsPaid(true)}
    />
  );
};

const Dinner: FC = () => {
  const { currency, dinner: text } = useText(workText);
  const [whoHadWhat, setWhoHadWhat] = useState<WhoHadWhat>({
    starter: ['zofia'],
    stew: ['ravi'],
    salad: ['zofia', 'ravi', 'lucia'],
    drinks: ['ravi', 'lucia'],
  });

  return (
    <BillSplit
      people={[
        { id: 'zofia', name: text.zofia },
        { id: 'ravi', name: text.ravi },
        { id: 'lucia', name: text.lucia },
      ]}
      dishes={[
        { id: 'starter', name: text.starter, price: 11 },
        { id: 'stew', name: text.stew, price: 16 },
        { id: 'salad', name: text.salad, price: 9.5 },
        { id: 'drinks', name: text.drinks, price: 18 },
      ]}
      currency={currency}
      value={whoHadWhat}
      onChange={setWhoHadWhat}
    />
  );
};

const Lighthouse: FC = () => {
  const { book: text } = useText(workText);
  const [page, setPage] = useState<number>(184);

  return (
    <BookProgress
      title={text.title}
      author={text.author}
      pages={312}
      pagesPerEvening={38}
      page={page}
      onChange={setPage}
    />
  );
};

const GuestHouse: FC = () => {
  const { guestHouse: text } = useText(workText);
  const [query, setQuery] = useState<string>('');

  return (
    <FaqSearch
      label={text.label}
      placeholder={text.placeholder}
      questions={text.questions}
      value={query}
      onChange={setQuery}
      empty={text.empty}
    />
  );
};

const WorkScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(workText);

  return (
    <Page title={pages.work}>
      <Section title={text.board.title}>
        <RepairCafe />
      </Section>
      <Section title={text.job.section}>
        <NightBaker />
      </Section>
      <Section title={text.family.title}>
        <Family />
      </Section>
      <Section title={text.largeFamily.title}>
        <LargeFamily />
      </Section>
      <Section title={text.savings.title}>
        <Kayak />
      </Section>
      <Section title={text.cabin.section}>
        <Cabin />
      </Section>
      <Section title={text.dinner.title}>
        <Dinner />
      </Section>
      <Section title={text.book.section}>
        <Lighthouse />
      </Section>
      <Section title={text.guestHouse.title}>
        <GuestHouse />
      </Section>
    </Page>
  );
};

export { WorkScreen as default };
