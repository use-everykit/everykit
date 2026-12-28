import { useState, type FC } from 'react';

import { Button, SideMenu, Text, type TabOption } from '@everykit/ui';

type Page = 'inbox' | 'calendar' | 'files' | 'settings';

const PAGES: readonly TabOption<Page>[] = [
  { value: 'inbox', label: 'Inbox', icon: 'mail', badge: 4 },
  { value: 'calendar', label: 'Calendar', icon: 'calendar' },
  { value: 'files', label: 'Files', icon: 'folder' },
  { value: 'settings', label: 'Settings', icon: 'gear' },
];

const SideMenuExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [page, setPage] = useState<Page>('inbox');

  return (
    <>
      <Button variant="secondary" icon="list" onPress={() => setIsOpen(true)}>
        {PAGES.find(({ value }) => value === page)?.label ?? ''}
      </Button>
      <SideMenu
        label="Main menu"
        open={isOpen}
        onClose={() => setIsOpen(false)}
        header={<Text variant="title">Allotment club</Text>}
        options={PAGES}
        value={page}
        onChange={setPage}
      />
    </>
  );
};

export { SideMenuExample };
