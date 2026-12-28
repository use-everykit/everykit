import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Composer, Message, type Attachment } from '@everykit/ui';

const ComposerExample: FC = () => {
  const [draft, setDraft] = useState<string>('Here is the map. Meet you at the north gate?');
  const [files, setFiles] = useState<readonly Attachment[]>([
    { id: 'map', name: 'trail-map.pdf', icon: 'map' },
  ]);
  const [sent, setSent] = useState<string>();

  const send = (): void => {
    setSent(draft.trim() === '' ? files.map(({ name }) => name).join(', ') : draft.trim());
    setDraft('');
    setFiles([]);
  };

  return (
    <View style={styles.chat}>
      <Message>Are we still on for the hike on Saturday?</Message>
      {sent !== undefined && <Message mine>{sent}</Message>}
      <Composer
        label="Message to Ngozi"
        value={draft}
        onChange={setDraft}
        onSend={send}
        attachments={files}
        onAttach={() => setFiles([{ id: 'list', name: 'packing-list.txt' }])}
        onRemoveAttachment={({ id }) => setFiles(files.filter((file) => file.id !== id))}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chat: { gap: 12 },
});

export { ComposerExample };
