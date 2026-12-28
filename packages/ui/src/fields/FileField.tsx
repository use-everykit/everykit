import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group, PanelRow, Pressable, Text, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { Field } from './Field';
import { formatFileSize } from './fileSize';

interface PickedFile {
  readonly id: string;
  readonly name: string;
  readonly icon?: IconName;
  /** In bytes. */
  readonly size?: number;
  /** How much of it is sent, from 0 to 1. Shown in place of the size. */
  readonly progress?: number;
  readonly error?: string;
}

interface FileFieldProps {
  readonly label: string;
  readonly files: readonly PickedFile[];
  /** Opens the file picker of the app, which then adds to `files`. */
  readonly onPick: () => void;
  readonly onRemove: (file: PickedFile) => void;
  /** Which files are fine, such as "PDF or photo, up to 10 MB". */
  readonly hint?: string;
  readonly error?: string | undefined;
}

interface FileRowProps {
  readonly file: PickedFile;
  readonly onRemove: (file: PickedFile) => void;
}

const FileRow: FC<FileRowProps> = ({ file, onRemove }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { name, icon = 'file', size, progress, error } = file;
  const state =
    progress === undefined
      ? size !== undefined && formatFileSize(size, locale, labels.fileSizes)
      : labels.sentShare(Math.round(progress * 100));
  const detail = error ?? state;

  return (
    <PanelRow style={styles.file}>
      <Icon name={icon} />
      <View style={styles.text}>
        <Text>{name}</Text>
        {detail !== false && (
          <Text variant="small" color={error === undefined ? 'muted' : 'bad'}>
            {detail}
          </Text>
        )}
      </View>
      <IconButton
        icon="x"
        label={labels.removeItem(name)}
        size="small"
        variant="plain"
        onPress={() => onRemove(file)}
      />
    </PanelRow>
  );
};

const MemoFileRow = memo(FileRow);

const FileField: FC<FileFieldProps> = ({ label, files, onPick, onRemove, hint, error }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const remove = useStableHandler(onRemove);

  return (
    <View style={styles.field}>
      <Field label={label} error={error}>
        <Pressable
          role="button"
          aria-label={[label, labels.chooseFile, hint]
            .filter((text) => text !== undefined)
            .join(', ')}
          onPress={onPick}
          style={({ pressed }) => [
            styles.drop,
            {
              borderRadius: corners.outer,
              borderColor: error === undefined ? colors.line : colors.bad,
            },
            pressed && styles.pressed,
          ]}
        >
          <Icon name="upload" />
          <Text weight="semibold" style={styles.centered}>
            {labels.chooseFile}
          </Text>
          {hint !== undefined && (
            <Text variant="small" color="muted" style={styles.centered}>
              {hint}
            </Text>
          )}
        </Pressable>
      </Field>
      {files.length > 0 && (
        <Group>
          {files.map((file) => (
            <MemoFileRow key={file.id} file={file} onRemove={remove} />
          ))}
        </Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 12 },
  drop: {
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  centered: { textAlign: 'center' },
  pressed: { opacity: 0.75 },
  file: { paddingEnd: 8 },
  text: { flex: 1 },
});

export { FileField, type FileFieldProps, type PickedFile };
