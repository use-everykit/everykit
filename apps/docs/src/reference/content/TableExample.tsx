import { useState, type FC } from 'react';

import { Table, type TableColumn, type TableSort } from '@everykit/ui';

interface Bean {
  readonly name: string;
  readonly bags: number;
  readonly price: number;
}

const BEANS: readonly Bean[] = [
  { name: 'Huila', bags: 42, price: 14.5 },
  { name: 'Yirgacheffe', bags: 18, price: 17 },
  { name: 'Antigua', bags: 65, price: 13.2 },
  { name: 'Tarrazú', bags: 7, price: 16.4 },
];
const COLUMNS: readonly TableColumn<Bean>[] = [
  { key: 'name', title: 'Coffee', value: ({ name }) => name, share: 2 },
  { key: 'bags', title: 'Bags', value: ({ bags }) => bags },
  {
    key: 'price',
    title: 'Price',
    value: ({ price }) => price,
    text: ({ price }) => `$${price.toFixed(2)}`,
  },
];

const TableExample: FC = () => {
  const [sort, setSort] = useState<TableSort>({ key: 'bags', direction: 'up' });

  return <Table label="Stock" columns={COLUMNS} rows={BEANS} sort={sort} onSortChange={setSort} />;
};

export { TableExample };
