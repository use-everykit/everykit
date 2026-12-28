import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { PanelRow, Pressable, Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Field, type FieldMessages } from './Field';
import { FlowingText } from './FlowingText';

interface SpokenText {
  readonly text: string;
  /** Other words it could have been, when the recogniser was not sure. */
  readonly others?: readonly string[];
}

interface VoiceFieldProps extends FieldMessages {
  readonly label: string;
  /** What was heard so far. The recording and the recognising are up to the app. */
  readonly value: readonly SpokenText[];
  /** Runs when somebody swaps a word that was not sure. */
  readonly onChange: (value: readonly SpokenText[]) => void;
  readonly isListening: boolean;
  readonly onListeningChange: (isListening: boolean) => void;
  /** How loud it was, from 0 to 1, with the latest one last. */
  readonly levels: readonly number[];
  /** The length of the recording. */
  readonly seconds: number;
  readonly placeholder?: string | undefined;
}

interface UnsureWordProps {
  readonly text: string;
  readonly onPress: () => void;
}

interface LevelsProps extends Pick<VoiceFieldProps, 'levels'> {
  readonly isLive: boolean;
}

/** Enough to fill the row on a tablet. */
const MAX_LEVELS: number = 90;
const LOUDEST: number = 38;
const QUIETEST: number = 4;
/** Short words are narrower than a fingertip. */
const AROUND_WORD = { top: 4, bottom: 4, left: 8, right: 8 } as const;

const UnsureWord: FC<UnsureWordProps> = ({ text, onPress }) => {
  const labels = useLabels();

  return (
    <Pressable
      role="button"
      aria-label={labels.unsureWord(text)}
      hitSlop={AROUND_WORD}
      onPress={onPress}
      style={({ pressed }) => [styles.unsure, pressed && styles.pressed]}
    >
      <Text weight="semibold" style={styles.unsureText}>
        {text}
      </Text>
    </Pressable>
  );
};

const LevelBars: FC<LevelsProps> = ({ levels, isLive }) => {
  const { colors } = useTheme();
  const color = { backgroundColor: isLive ? colors.primary : colors.line };

  return (
    <View aria-hidden style={styles.levels}>
      {levels.slice(-MAX_LEVELS).map((level, index) => (
        <View
          key={index}
          style={[styles.level, color, { height: Math.max(QUIETEST, level * LOUDEST) }]}
        />
      ))}
    </View>
  );
};

const Levels = memo(LevelBars);

const Heard: FC<Pick<VoiceFieldProps, 'value' | 'onChange' | 'placeholder'>> = ({
  value,
  onChange,
  placeholder,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  /** The word goes to the end of the line, so pressing on brings it back. */
  const swap = (at: number): void =>
    onChange(
      value.map((heard, index) => {
        const [next, ...rest] = heard.others ?? [];
        return index === at && next !== undefined
          ? { text: next, others: [...rest, heard.text] }
          : heard;
      }),
    );

  return (
    <View aria-live="polite" style={[styles.heard, place, { backgroundColor: colors.surface }]}>
      {value.length === 0 ? (
        <Text color="muted">{placeholder}</Text>
      ) : (
        <FlowingText
          pieces={value.flatMap(({ text, others = [] }, index) => [
            others.length === 0 ? (
              text
            ) : (
              <UnsureWord key={index} text={text} onPress={() => swap(index)} />
            ),
            ' ',
          ])}
        />
      )}
    </View>
  );
};

/** Shows what is heard, and which words to check. */
const VoiceField: FC<VoiceFieldProps> = ({
  label,
  value,
  onChange,
  isListening,
  onListeningChange,
  levels,
  seconds,
  placeholder,
  ...messages
}) => {
  const labels = useLabels();

  return (
    <Field label={label} {...messages}>
      <Heard value={value} onChange={onChange} placeholder={placeholder} />
      <PanelRow role="group" aria-label={label}>
        <IconButton
          icon={isListening ? 'stop' : 'mic'}
          iconVariant={isListening ? 'solid' : 'line'}
          label={isListening ? labels.stopListening : labels.speak}
          variant={isListening ? 'danger' : 'primary'}
          onPress={() => onListeningChange(!isListening)}
        />
        <Levels levels={levels} isLive={isListening} />
        <Text variant="small" role="status">
          {isListening ? labels.listening : labels.secondsLong(seconds)}
        </Text>
      </PanelRow>
    </Field>
  );
};

const styles = StyleSheet.create({
  heard: { minHeight: 64, justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  unsure: { minHeight: 36, justifyContent: 'center' },
  unsureText: {
    fontSize: 21,
    lineHeight: 32,
    letterSpacing: -0.3,
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
  },
  pressed: { opacity: 0.75 },
  levels: {
    flex: 1,
    minHeight: LOUDEST,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 3,
    overflow: 'hidden',
  },
  level: { width: 4, borderRadius: 2 },
});

export { VoiceField, type SpokenText, type VoiceFieldProps };
