import { type IconName } from '../icons';

interface Transaction {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly icon: IconName;
  /** Above zero for money that comes in. */
  readonly amount: number;
  /** An ISO day. */
  readonly day: string;
}

interface TransactionDay {
  readonly day: string;
  readonly total: number;
  readonly items: readonly Transaction[];
}

/** One group for each day, with the newest first. */
const transactionDays = (items: readonly Transaction[]): readonly TransactionDay[] => {
  const days = new Map<string, Transaction[]>();
  items.forEach((item) => {
    const ofDay = days.get(item.day);
    if (ofDay === undefined) days.set(item.day, [item]);
    else ofDay.push(item);
  });
  return [...days]
    .sort(([one], [other]) => (one < other ? 1 : -1))
    .map(([day, ofDay]) => ({
      day,
      items: ofDay,
      total: ofDay.reduce((sum, { amount }) => sum + amount, 0),
    }));
};

export { transactionDays, type Transaction, type TransactionDay };
