import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormatBar, RichTextField, useRichText, type TextBlock } from '@everykit/ui';

const RichTextFieldExample: FC = () => {
  const [report, setReport] = useState<readonly TextBlock[]>([
    { kind: 'heading', spans: [{ text: 'Boiler visit' }] },
    { spans: [{ text: 'Pressure was ' }, { text: '0.6 bar', marks: ['bold'] }, { text: '.' }] },
    { kind: 'bullet', spans: [{ text: 'Refilled to 1.5 bar' }] },
    { kind: 'bullet', spans: [{ text: 'Valve needs replacing' }] },
  ]);
  const editor = useRichText(report, setReport);

  return (
    <View style={styles.editor}>
      <RichTextField label="Report" editor={editor} />
      <FormatBar editor={editor} items={['bold', 'italic', 'heading', 'bullet', 'undo', 'redo']} />
    </View>
  );
};

const styles = StyleSheet.create({
  editor: { gap: 12 },
});

export { RichTextFieldExample };
