import { render, screen } from '@testing-library/react-native';
import { type ReactElement } from 'react';

import { Reactions } from '../actions';
import { BUTTON_GAP } from '../base';
import { RatingBreakdown } from '../charts';
import { Rating } from '../choices';
import { FileTree, PlanCompare } from '../content';
import { EverykitProvider } from '../EverykitProvider';
import { TabBar, Tabs, type TabOption } from '../navigation';

interface ButtonList {
  readonly name: string;
  readonly list: ReactElement;
}

const ignore = (): void => undefined;

const TABS: readonly TabOption<string>[] = [
  { value: 'home', label: 'Home', icon: 'home' },
  { value: 'find', label: 'Find', icon: 'search' },
];

const LISTS: readonly ButtonList[] = [
  {
    name: 'Reactions',
    list: <Reactions label="List" options={TABS} counts={{}} value="home" onChange={ignore} />,
  },
  {
    name: 'RatingBreakdown',
    list: <RatingBreakdown label="List" counts={[1, 2, 3, 4, 5]} value={4} onChange={ignore} />,
  },
  { name: 'Rating', list: <Rating label="List" value={2} onChange={ignore} /> },
  {
    name: 'FileTree',
    list: (
      <FileTree
        label="List"
        nodes={[
          { id: 'lease', name: 'Lease' },
          { id: 'plans', name: 'Plans' },
        ]}
        open={[]}
        onOpenChange={ignore}
        value="lease"
        onChange={ignore}
      />
    ),
  },
  {
    name: 'PlanCompare',
    list: (
      <PlanCompare
        label="List"
        plans={[
          { value: 'solo', name: 'Solo', price: '$0' },
          { value: 'duo', name: 'Duo', price: '$6' },
        ]}
        features={[]}
        value="solo"
        onChange={ignore}
      />
    ),
  },
  {
    name: 'TabBar',
    list: <TabBar label="List" options={TABS} value="home" onChange={ignore} />,
  },
  {
    name: 'TabBar at the side',
    list: <TabBar label="List" options={TABS} value="home" onChange={ignore} placement="side" />,
  },
  {
    name: 'Tabs',
    list: (
      <Tabs label="List" options={TABS} value="home" onChange={ignore}>
        {null}
      </Tabs>
    ),
  },
];

describe('Buttons beside each other', () => {
  it.each(LISTS)('do not touch in $name', async ({ list }) => {
    await render(<EverykitProvider>{list}</EverykitProvider>);

    expect(screen.getByLabelText('List')).toHaveStyle({ gap: BUTTON_GAP });
  });
});
