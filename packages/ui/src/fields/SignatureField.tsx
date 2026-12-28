import { memo, useRef, useState, type FC, type ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type HostInstance,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Button } from '../actions';
import {
  dragArea,
  fontStyle,
  gapForRing,
  Group,
  TextInput,
  useInputRing,
  useInputSide,
  usePlaceStyle,
  useScrollHold,
} from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Field } from './Field';
import { strokePath, type Point, type Stroke } from './signature';

interface SignatureFieldProps {
  readonly label: string;
  /** The lines that are drawn, in points from the top left corner. */
  readonly value: readonly Stroke[];
  readonly onChange: (value: readonly Stroke[]) => void;
  readonly typedName?: string;
  /** Lets people type their name when drawing it is hard for them. */
  readonly onTypedNameChange?: (name: string) => void;
  readonly error?: string | undefined;
}

interface SheetProps {
  readonly label: string;
  readonly strokes: readonly Stroke[];
  readonly onDraw: (stroke: Stroke) => void;
}

interface LineProps {
  readonly stroke: Stroke;
}

interface PaperProps {
  readonly children: ReactNode;
}

const HEIGHT: number = 176;
/** Longer than people lift the pen between two strokes. */
const BETWEEN_STROKES: number = 700;

const Line: FC<LineProps> = ({ stroke }) => {
  const { colors } = useTheme();

  return (
    <Path
      d={strokePath(stroke)}
      fill="none"
      stroke={colors.ink}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

const MemoLine = memo(Line);

const SigningSheet: FC<SheetProps> = ({ label, strokes, onDraw }) => {
  const sheet = useRef<HostInstance>(null);
  const { hold, release } = useScrollHold();
  const corner = useRef<Point>({ x: 0, y: 0 });
  const drawn = useRef<Stroke>([]);
  const [current, setCurrent] = useState<Stroke>([]);

  const add = ({ nativeEvent: { pageX, pageY } }: GestureResponderEvent): void => {
    const { x, y } = corner.current;
    drawn.current = [...drawn.current, { x: Math.round(pageX - x), y: Math.round(pageY - y) }];
    setCurrent(drawn.current);
  };

  const finish = (): void => {
    release(BETWEEN_STROKES);
    if (drawn.current.length > 0) onDraw(drawn.current);
    drawn.current = [];
    setCurrent([]);
  };

  return (
    <View
      {...dragArea}
      ref={sheet}
      accessible
      role="img"
      aria-label={label}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(event) => {
        hold();
        sheet.current?.measureInWindow((x, y) => {
          corner.current = { x, y };
          add(event);
        });
        // Keeps Android from scrolling the page.
        return true;
      }}
      onResponderMove={add}
      onResponderRelease={finish}
      onResponderTerminate={finish}
      style={styles.sheet}
    >
      <Svg width="100%" height="100%" style={styles.drawing}>
        {[...strokes, current].map((stroke, index) => (
          <MemoLine key={index} stroke={stroke} />
        ))}
      </Svg>
    </View>
  );
};

const Paper: FC<PaperProps> = ({ children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.paper, place, { backgroundColor: colors.surface }]}>
      <View style={[styles.line, { borderColor: colors.line }]}>
        <Icon name="x" size={19} color="muted" />
      </View>
      {children}
    </View>
  );
};

const SignatureField: FC<SignatureFieldProps> = ({
  label,
  value,
  onChange,
  typedName = '',
  onTypedNameChange,
  error,
}) => {
  const { colors, corners, fonts } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);
  const side = useInputSide();
  const labels = useLabels();
  const [isTyping, setIsTyping] = useState<boolean>(
    typedName !== '' || (Platform.isTV && onTypedNameChange !== undefined),
  );

  return (
    <Field label={label} error={error}>
      <Paper>
        {isTyping ? (
          <TextInput
            aria-label={labels.signatureName}
            placeholder={labels.signatureName}
            placeholderTextColor={colors.muted}
            selectionColor={colors.primary}
            value={typedName}
            onChangeText={onTypedNameChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoComplete="name"
            autoCapitalize="words"
            maxFontSizeMultiplier={1.4}
            style={[
              styles.typed,
              fontStyle(fonts, 'regular'),
              side,
              { color: colors.ink },
              ring && { borderRadius: corners.joined },
              ring,
            ]}
          />
        ) : (
          <SigningSheet
            label={label}
            strokes={value}
            onDraw={(stroke) => onChange([...value, stroke])}
          />
        )}
      </Paper>
      <Group direction="row" equal>
        <Button
          variant="secondary"
          disabled={isTyping || value.length === 0}
          onPress={() => onChange(value.slice(0, -1))}
          style={styles.button}
        >
          {labels.undo}
        </Button>
        <Button
          variant="secondary"
          disabled={isTyping ? typedName === '' : value.length === 0}
          onPress={() => (isTyping ? onTypedNameChange?.('') : onChange([]))}
          style={styles.button}
        >
          {labels.clear}
        </Button>
        {onTypedNameChange !== undefined && (
          <Button
            variant={isTyping ? 'primary' : 'secondary'}
            aria-pressed={isTyping}
            onPress={() => {
              if (isTyping) onTypedNameChange('');
              else onChange([]);
              setIsTyping(!isTyping);
            }}
            style={styles.button}
          >
            {labels.typeName}
          </Button>
        )}
      </Group>
    </Field>
  );
};

const styles = StyleSheet.create({
  paper: { height: HEIGHT, overflow: 'hidden' },
  line: {
    position: 'absolute',
    start: 18,
    end: 18,
    bottom: 34,
    borderBottomWidth: 2,
    paddingBottom: 5,
  },
  sheet: { flex: 1, userSelect: 'none' },
  drawing: { pointerEvents: 'none' },
  typed: {
    position: 'absolute',
    start: 38 + gapForRing(2),
    end: 10,
    bottom: 36 + gapForRing(2),
    padding: 0,
    paddingHorizontal: 8,
    fontSize: 24,
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
  button: { paddingHorizontal: 8 },
});

export { SignatureField, type SignatureFieldProps };
