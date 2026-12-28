import { useState, type FC } from 'react';

import {
  Button,
  ChatPoll,
  CommandSearch,
  Dialog,
  Group,
  ListItem,
  Notice,
  NotificationList,
  Sheet,
  Stepper,
  Text,
  useActionSheet,
  useToast,
  type Command,
  type NotificationItem,
  type PollOption,
} from '@everykit/ui';

type Opened = 'dialog' | 'sheet' | 'search';
type Snooze = 'hour' | 'evening' | 'off';
type Film = 'western' | 'heist' | 'space';

const VOTES: readonly PollOption<Film>[] = [
  { value: 'western', label: 'The old western', votes: 2 },
  { value: 'heist', label: 'The heist one', votes: 4 },
  { value: 'space', label: 'Anything in space', votes: 1 },
];

const ThingsThatOpen: FC = () => {
  const showToast = useToast();
  const pickAction = useActionSheet();
  const [opened, setOpened] = useState<Opened>();
  const [people, setPeople] = useState<number>(2);
  const close = (): void => setOpened(undefined);

  const commands: readonly Command[] = [
    { label: 'New order', icon: 'plus', keys: ['N'], onPress: () => showToast('Order started') },
    { label: 'Find a customer', icon: 'user', onPress: () => showToast('Customers opened') },
    { label: 'Print the labels', icon: 'printer', onPress: () => showToast('Labels printed') },
  ];

  const snooze = async (): Promise<void> => {
    const choice = await pickAction<Snooze>({
      title: 'Pause reminders',
      options: [
        { value: 'hour', label: 'For an hour', icon: 'clock' },
        { value: 'evening', label: 'Until this evening', icon: 'moon' },
        { value: 'off', label: 'Turn them off', icon: 'x', danger: true },
      ],
    });
    if (choice !== undefined) showToast(choice === 'off' ? 'Reminders are off' : 'Paused');
  };

  return (
    <>
      <Group>
        <ListItem icon="chat" title="Dialog" onPress={() => setOpened('dialog')} />
        <ListItem icon="calendar" title="Sheet" onPress={() => setOpened('sheet')} />
        <ListItem icon="list" title="Action sheet" onPress={() => void snooze()} />
        <ListItem icon="search" title="Command search" onPress={() => setOpened('search')} />
        <ListItem
          icon="bell"
          title="Toast"
          onPress={() => showToast('Table saved', { action: 'Undo', onAction: () => undefined })}
        />
      </Group>
      <Dialog
        open={opened === 'dialog'}
        onClose={close}
        title="The bakery is running late"
        actions={
          <Group>
            <Button onPress={close}>Pick up at 18:30</Button>
            <Button variant="secondary" onPress={close}>
              Keep 17:00, without the rye
            </Button>
          </Group>
        }
      >
        Your rye bread needs another hour in the oven. The rest of the order is ready.
      </Dialog>
      <Sheet
        open={opened === 'sheet'}
        onClose={close}
        title="Reserve a table"
        footer={<Button onPress={close}>{`Reserve for ${people}`}</Button>}
      >
        <Text color="muted">Friday, May 21 at 19:30. We hold the table for 15 minutes.</Text>
        <Stepper label="People" value={people} min={1} max={8} onChange={setPeople} />
      </Sheet>
      <CommandSearch
        open={opened === 'search'}
        onClose={close}
        commands={commands}
        placeholder="Type a command"
      />
    </>
  );
};

const News: FC = () => {
  const [unread, setUnread] = useState<readonly string[]>(['invite', 'review']);
  const items: readonly NotificationItem[] = [
    {
      id: 'invite',
      icon: 'calendar',
      title: 'Karim invited you',
      detail: 'Street party, June 12',
      unread: unread.includes('invite'),
    },
    {
      id: 'review',
      icon: 'star',
      title: 'New review',
      detail: 'Five stars for the blue mug',
      unread: unread.includes('review'),
    },
    { id: 'payout', icon: 'bank', title: 'Payout sent', detail: '€184.20', unread: false },
  ];

  return (
    <NotificationList
      title="Today"
      items={items}
      onPress={(id) => setUnread(unread.filter((other) => other !== id))}
      onReadAll={() => setUnread([])}
    />
  );
};

const Poll: FC = () => {
  const [film, setFilm] = useState<Film>();

  return (
    <ChatPoll
      question="Which film on Friday?"
      options={VOTES.map((option) =>
        option.value === film ? { ...option, votes: option.votes + 1 } : option,
      )}
      note="ends tonight"
      value={film}
      onChange={setFilm}
    />
  );
};

const Messages: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <ThingsThatOpen />
    </div>
    <div className="showcase-column">
      <News />
      <Notice icon="ticket">Your tickets are in your mail.</Notice>
    </div>
    <div className="showcase-column">
      <Poll />
    </div>
  </div>
);

export { Messages };
