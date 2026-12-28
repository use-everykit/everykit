import { memo, useState, type FC } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import {
  Group,
  isAppleTv,
  Pressable,
  Text,
  useInputRing,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { GrowingInput } from './GrowingInput';

interface Attachment {
  readonly id: string;
  readonly name: string;
  /** Shows a picture in place of the icon and the name. */
  readonly photo?: string;
  readonly icon?: IconName;
}

interface ComposerProps {
  /** Such as "Message to Ngozi". */
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onSend: () => void;
  readonly attachments?: readonly Attachment[];
  readonly onRemoveAttachment?: (attachment: Attachment) => void;
  /** Shows a button that attaches a file. */
  readonly onAttach?: () => void;
  readonly onAddPhoto?: () => void;
}

interface AttachmentTileProps {
  readonly attachment: Attachment;
  readonly onRemove: (attachment: Attachment) => void;
}

const AttachmentTile: FC<AttachmentTileProps> = ({ attachment, onRemove }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle(corners.outer);
  const { name, photo, icon = 'file' } = attachment;

  return (
    <Pressable
      role="button"
      aria-label={labels.removeItem(name)}
      onPress={() => onRemove(attachment)}
      style={({ pressed }) => [
        styles.attachment,
        place,
        { backgroundColor: colors.tint },
        pressed && styles.pressed,
      ]}
    >
      {photo === undefined ? (
        <>
          <Icon name={icon} size={19} color="onTint" />
          <Text variant="small" weight="semibold" color="onTint" style={styles.name}>
            {name}
          </Text>
        </>
      ) : (
        <Image source={{ uri: photo }} alt="" style={styles.photo} />
      )}
      <Icon name="x" size={19} color="onTint" />
    </Pressable>
  );
};

const MemoAttachmentTile = memo(AttachmentTile);

/** The box at the bottom of a chat. */
const Composer: FC<ComposerProps> = ({
  label,
  value,
  onChange,
  onSend,
  attachments = [],
  onRemoveAttachment,
  onAttach,
  onAddPhoto,
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);
  const remove = useStableHandler((attachment: Attachment): void =>
    onRemoveAttachment?.(attachment),
  );
  const isEmpty = value.trim() === '' && attachments.length === 0;

  return (
    <View
      style={[
        styles.composer,
        {
          backgroundColor: colors.surface,
          borderRadius: corners.outer * 1.4,
          borderColor: isFocused && !isAppleTv ? colors.primary : colors.surface,
        },
        ring,
      ]}
    >
      {attachments.length > 0 && (
        <Group direction="row" style={styles.attachments}>
          {attachments.map((attachment) => (
            <MemoAttachmentTile key={attachment.id} attachment={attachment} onRemove={remove} />
          ))}
        </Group>
      )}
      <View style={styles.text}>
        <GrowingInput
          aria-label={label}
          placeholder={label}
          value={value}
          onChangeText={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          maxLines={6}
        />
      </View>
      <View style={styles.tools}>
        {onAttach !== undefined && (
          <IconButton
            icon="attach"
            label={labels.attachFile}
            variant="plain"
            size="small"
            onPress={onAttach}
          />
        )}
        {onAddPhoto !== undefined && (
          <IconButton
            icon="image"
            label={labels.addPhoto}
            variant="plain"
            size="small"
            onPress={onAddPhoto}
          />
        )}
        <IconButton
          icon="send"
          label={labels.send}
          variant="primary"
          disabled={isEmpty}
          onPress={onSend}
          style={styles.send}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  composer: { gap: 4, borderWidth: 2, padding: 5 },
  attachments: { flexWrap: 'wrap' },
  attachment: {
    minWidth: 68,
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  photo: { width: 52, height: 52, marginStart: -4, borderRadius: 10 },
  name: { flexShrink: 1 },
  pressed: { opacity: 0.75 },
  text: { paddingHorizontal: 12, paddingVertical: 9 },
  tools: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  send: { minHeight: 44, marginStart: 'auto' },
});

export { Composer, type Attachment, type ComposerProps };
