import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Chat, Composer, Header, useToast, type ChatAuthor, type ChatMessage } from '@everykit/ui';

const TODAY = '2027-04-10';

const ME: ChatAuthor = { id: 'me', name: 'Joana' };
const RUBEN: ChatAuthor = { id: 'ruben', name: 'Ruben Maes', variant: 'accent' };
const AIKO: ChatAuthor = { id: 'aiko', name: 'Aiko Tanaka' };

const SENT: readonly ChatMessage[] = [
  { id: '0', author: AIKO, text: 'Who is near the garden?', day: TODAY },
  { id: '1', author: RUBEN, text: 'The tomatoes need water today.', day: TODAY },
  { id: '2', author: ME, text: 'I can go after work.', day: TODAY, state: 'read' },
  { id: '3', author: AIKO, text: 'The key is under the blue pot.', day: TODAY },
  { id: '4', author: AIKO, text: 'And please take some lettuce home!', day: TODAY },
];

const ChatScreen: FC = () => {
  const showToast = useToast();
  const [messages, setMessages] = useState<readonly ChatMessage[]>(SENT);
  const [draft, setDraft] = useState<string>('');

  const send = (): void => {
    const text = draft.trim();
    if (text === '') return;
    const id = String(messages.length);
    setMessages([...messages, { id, author: ME, text, day: TODAY, state: 'sent' }]);
    setDraft('');
  };

  return (
    <View style={styles.screen}>
      <Header
        title="Allotment 14"
        onBack={() => showToast('Back to all chats')}
        actions={[
          { icon: 'phone', label: 'Call the group', onPress: () => showToast('Calls the group') },
        ]}
      />
      <View style={styles.messages}>
        <Chat messages={messages} me="me" group today={TODAY} />
      </View>
      <View style={styles.composer}>
        <Composer label="Message to the group" value={draft} onChange={setDraft} onSend={send} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: 8 },
  messages: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: 16, paddingBottom: 16 },
  composer: { paddingHorizontal: 12, paddingBottom: 16 },
});

export { ChatScreen };
