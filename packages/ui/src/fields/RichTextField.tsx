import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Field, type FieldMessages } from './Field';
import { FieldBox } from './FieldBox';
import { RichText } from './RichText';
import { isStyled, plainTextOf, type TextBlock } from './styledText';
import { type RichTextEditor } from './useRichText';

interface RichTextFieldProps extends FieldMessages {
  readonly label: string;
  /** From `useRichText`. */
  readonly editor: RichTextEditor;
  readonly placeholder?: string;
  readonly lines?: number;
  readonly disabled?: boolean;
}

interface PreviewProps {
  readonly value: readonly TextBlock[];
}

const Preview: FC<PreviewProps> = ({ value }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View
      role="group"
      aria-label={labels.preview}
      style={[styles.preview, place, { backgroundColor: colors.surface }]}
    >
      <Text variant="small" color="muted">
        {labels.preview}
      </Text>
      <RichText value={value} />
    </View>
  );
};

/**
 * A text input shows all of its text in one style on the web. So that it is the same everywhere,
 * people write plain text and see the styled one in a preview below.
 */
const RichTextField: FC<RichTextFieldProps> = ({
  label,
  editor,
  placeholder,
  lines = 4,
  disabled = false,
  ...messages
}) => {
  const { value, type, select } = editor;

  return (
    <Field label={label} {...messages}>
      <FieldBox
        label={label}
        value={plainTextOf(value)}
        onChange={type}
        onSelectionChange={({ nativeEvent }) => select(nativeEvent.selection)}
        placeholder={placeholder}
        lines={lines}
        disabled={disabled}
        isWrong={messages.error !== undefined}
      />
      {isStyled(value) && <Preview value={value} />}
    </Field>
  );
};

const styles = StyleSheet.create({
  preview: { gap: 6, paddingHorizontal: 16, paddingVertical: 13 },
});

export { RichTextField, type RichTextFieldProps };
