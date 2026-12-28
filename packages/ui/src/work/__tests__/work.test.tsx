import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { BoardColumn } from '../BoardColumn';
import { BookProgress } from '../BookProgress';
import { FaqSearch } from '../FaqSearch';
import { SavingsGoal } from '../SavingsGoal';
import { SharedCosts } from '../SharedCosts';

const Questions: FC = () => {
  const [query, setQuery] = useState<string>('');
  return (
    <FaqSearch
      label="Search the questions"
      value={query}
      onChange={setQuery}
      empty="No answer to that yet."
      questions={[
        { value: 'dog', title: 'Can I bring my dog?', text: 'Yes, but not to the café.' },
        { value: 'parking', title: 'Is there parking?', text: 'Six places behind the barn.' },
      ]}
    />
  );
};

describe('BoardColumn', () => {
  const cards = [{ id: 'lamp', title: 'Desk lamp' }];

  it('moves a card with one press when there is one place to go', async () => {
    const onMove = jest.fn<void, [string, string]>();
    await render(
      <BoardColumn
        title="In repair"
        cards={cards}
        limit={1}
        moves={[{ value: 'fixed', label: 'Fixed' }]}
        onMove={onMove}
        empty="Nothing here."
      />,
    );
    expect(screen.getByText('1 of 1, full')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Desk lamp: Fixed' }));
    expect(onMove).toHaveBeenCalledWith('lamp', 'fixed');
  });

  it('asks where to when there are more', async () => {
    const onMove = jest.fn<void, [string, string]>();
    await render(
      <BoardColumn
        title="In repair"
        cards={cards}
        moves={[
          { value: 'waiting', label: 'Waiting for parts' },
          { value: 'fixed', label: 'Fixed' },
        ]}
        onMove={onMove}
        empty="Nothing here."
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Move Desk lamp' }));
    await fireEvent.press(screen.getByRole('menuitem', { name: 'Waiting for parts' }));
    expect(onMove).toHaveBeenCalledWith('lamp', 'waiting');
  });
});

describe('FaqSearch', () => {
  it('opens what it finds, without minding accents, and lets people close it', async () => {
    await render(<Questions />);
    expect(screen.queryByText('Yes, but not to the café.')).toBeNull();
    await fireEvent.changeText(screen.getByLabelText('Search the questions'), 'cafe');
    expect(screen.getByText('Yes, but not to the café.')).toBeOnTheScreen();
    expect(screen.queryByText('Is there parking?')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Can I bring my dog?' }));
    expect(screen.queryByText('Yes, but not to the café.')).toBeNull();
  });

  it('says so when there is no answer, and shows everything again after that', async () => {
    await render(<Questions />);
    await fireEvent.changeText(screen.getByLabelText('Search the questions'), 'sauna');
    expect(screen.getByText('No answer to that yet.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Clear' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Is there parking?' }));
    expect(screen.getByText('Six places behind the barn.')).toBeOnTheScreen();
  });
});

describe('SavingsGoal', () => {
  it('never adds more than what is missing', async () => {
    const onAdd = jest.fn<void, [number]>();
    await render(
      <SavingsGoal
        name="Kayak"
        saved={889.9}
        goal={900}
        currency="EUR"
        perMonth={65}
        quickAdd={[10, 50]}
        onAdd={onAdd}
      />,
    );
    expect(screen.getByText('€10.10 to go, about 1 month at €65')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: /50/ }));
    expect(onAdd).toHaveBeenCalledWith(10.1);
  });
});

describe('SharedCosts', () => {
  it('offers to pay only what you owe', async () => {
    const onSettle = jest.fn<void, [string]>();
    await render(
      <SharedCosts
        title="Cabin weekend"
        detail="€486 spent by four people"
        currency="EUR"
        onSettle={onSettle}
        balances={[
          { id: 'kofi', person: { name: 'Kofi' }, detail: 'Firewood', amount: 32.5 },
          { id: 'signe', person: { name: 'Signe' }, detail: 'The cabin', amount: -61 },
        ]}
      />,
    );
    expect(screen.getByText('Kofi owes you')).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(1);
    await fireEvent.press(screen.getByRole('button', { name: 'Pay Signe €61.00' }));
    expect(onSettle).toHaveBeenCalledWith('signe');
  });
});

describe('BookProgress', () => {
  it('counts evenings until the last page', async () => {
    const onChange = jest.fn<void, [number]>();
    const book = { title: 'The Lighthouse Accounts', author: 'Ida Marchetti', pages: 312 };
    await render(<BookProgress {...book} page={184} pagesPerEvening={38} onChange={onChange} />);
    expect(screen.getByText('128 pages left, about 3 evenings')).toBeOnTheScreen();
    await screen.rerender(<BookProgress {...book} page={312} onChange={onChange} />);
    expect(screen.getByText('Finished')).toBeOnTheScreen();
  });
});
