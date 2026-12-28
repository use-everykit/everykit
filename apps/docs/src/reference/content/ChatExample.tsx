import { useState, type FC } from 'react';

import { Chat, type ChatAuthor, type ChatMessage } from '@everykit/ui';

const ME: ChatAuthor = { id: 'me', name: 'Joana' };
const PRIYA: ChatAuthor = { id: 'priya', name: 'Priya Nair', variant: 'accent' };
const OTTO: ChatAuthor = { id: 'otto', name: 'Otto Brandt' };

const SENT: readonly ChatMessage[] = [
  { id: '1', author: ME, text: 'Who can bring a grill?', day: '2027-05-14', state: 'read' },
  { id: '2', author: OTTO, text: 'I have one.', day: '2027-05-15' },
  { id: '3', author: OTTO, text: 'It needs charcoal though.', day: '2027-05-15' },
  { id: '4', author: PRIYA, text: 'I can stop at the store on the way.', day: '2027-05-15' },
  {
    id: '5',
    author: ME,
    text: 'Great, then I will make the salad.',
    day: '2027-05-15',
    state: 'failed',
  },
];

const ChatExample: FC = () => {
  const [messages, setMessages] = useState<readonly ChatMessage[]>(SENT);

  const retry = (id: string): void =>
    setMessages(
      messages.map((message) => (message.id === id ? { ...message, state: 'sent' } : message)),
    );

  return (
    <Chat messages={messages} me="me" group unreadFrom="4" today="2027-05-15" onRetry={retry} />
  );
};

export { ChatExample };
