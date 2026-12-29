import { createContext, useCallback, useContext, useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import {
  Group,
  Overlay,
  Pressable,
  RING_INSIDE,
  ScrollView,
  sheetPlacement,
  Text,
  useInsets,
  usePlaceStyle,
  useWindowSize,
  type Option,
} from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface ActionOption<Value extends string> extends Option<Value> {
  readonly danger?: boolean;
}

interface ActionSheetQuestion<Value extends string> {
  /** Read aloud when it opens. */
  readonly title: string;
  readonly options: readonly ActionOption<Value>[];
}

/** Resolves with the value that was picked, or with nothing after "Cancel". */
type PickAction = <Value extends string>(
  question: ActionSheetQuestion<Value>,
) => Promise<Value | undefined>;

interface Row extends Omit<ActionOption<string>, 'value'> {
  readonly answer: () => void;
}

interface OpenSheet {
  readonly title: string;
  readonly rows: readonly Row[];
  readonly cancel: () => void;
}

interface ActionRowProps extends Omit<Row, 'answer'> {
  readonly onPress: () => void;
}

interface ActionSheetProps extends OpenSheet {
  readonly onClose: () => void;
}

interface ActionSheetProviderProps {
  readonly children: ReactNode;
}

const MARGIN: number = 12;

const ActionSheetContext = createContext<PickAction | null>(null);

const ActionRow: FC<ActionRowProps> = ({ label, icon, danger = false, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = danger ? 'bad' : 'onTint';

  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        place,
        { backgroundColor: danger ? colors.badTint : colors.tint },
        pressed && styles.pressed,
      ]}
    >
      {icon !== undefined && <Icon name={icon} color={color} />}
      <Text weight="semibold" color={color} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
};

const ActionSheet: FC<ActionSheetProps> = ({ title, rows, cancel, onClose }) => {
  const labels = useLabels();
  const { corners } = useTheme();
  const { width, height } = useWindowSize();
  const { top, bottom } = useInsets();
  const { placement } = sheetPlacement(width, height);

  const closeWith = (answer: () => void) => (): void => {
    onClose();
    answer();
  };

  return (
    <Overlay open onClose={closeWith(cancel)} label={title} placement={placement}>
      <View
        style={[
          styles.sheet,
          {
            width: Math.min(width, 480) - MARGIN * 2,
            maxHeight: height - top - MARGIN,
            paddingBottom: placement === 'center' ? 0 : bottom + MARGIN,
          },
        ]}
      >
        <ScrollView style={[styles.scroll, { borderRadius: corners.outer }]}>
          <Group>
            {rows.map(({ answer, ...row }) => (
              <ActionRow key={row.label} {...row} onPress={closeWith(answer)} />
            ))}
          </Group>
        </ScrollView>
        <Button onPress={closeWith(cancel)}>{labels.cancel}</Button>
      </View>
    </Overlay>
  );
};

const ActionSheetProvider: FC<ActionSheetProviderProps> = ({ children }) => {
  const [sheet, setSheet] = useState<OpenSheet | null>(null);

  const pick = useCallback<PickAction>(
    ({ title, options }) =>
      new Promise((resolve) => {
        setSheet((open) => {
          open?.cancel();
          return {
            title,
            rows: options.map(({ value, ...row }) => ({
              ...row,
              answer: (): void => resolve(value),
            })),
            cancel: (): void => resolve(undefined),
          };
        });
      }),
    [],
  );

  return (
    <ActionSheetContext value={pick}>
      {children}
      {sheet !== null && <ActionSheet {...sheet} onClose={() => setSheet(null)} />}
    </ActionSheetContext>
  );
};

/** Lets people pick what to do: `const choice = await pickAction({ title, options });` */
const useActionSheet = (): PickAction => {
  const pick = useContext(ActionSheetContext);
  if (pick === null) throw new Error('useActionSheet needs an EverykitProvider above it.');
  return pick;
};

const styles = StyleSheet.create({
  sheet: { flexShrink: 1, gap: 10 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  row: {
    minHeight: 58,
    outlineOffset: RING_INSIDE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  label: { flexShrink: 1, textAlign: 'center' },
  pressed: { opacity: 0.75 },
});

export {
  ActionSheetProvider,
  useActionSheet,
  type ActionOption,
  type ActionSheetQuestion,
  type PickAction,
};
