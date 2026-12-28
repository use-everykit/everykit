import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import {
  Choice,
  Group,
  PanelRow,
  radioKeys,
  Text,
  usePlaceStyle,
  useRoomForWords,
  useStableHandler,
  type Option,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme, type ColorName } from '../theme';

type Wish = 'with' | 'any' | 'without';

type Wishes<Value extends string> = Readonly<Partial<Record<Value, Wish>>>;

interface WishFilterProps<Value extends string> {
  readonly label: string;
  readonly options: readonly Option<Value>[];
  /** Anything left out counts as `any`. */
  readonly value: Wishes<Value>;
  readonly onChange: (value: Wishes<Value>) => void;
}

interface WishChoiceProps {
  readonly wish: Wish;
  readonly label: string;
  readonly checked: boolean;
  readonly onPress: () => void;
}

interface WishRowProps {
  readonly label: string;
  readonly index: number;
  readonly chosen: Wish;
  readonly onPick: (index: number, wish: Wish) => void;
}

interface WishLook {
  readonly icon?: IconName;
  readonly background: ColorName;
  readonly foreground: ColorName;
}

const WISHES: readonly Wish[] = ['with', 'any', 'without'];

const LOOKS: Readonly<Record<Wish, WishLook>> = {
  with: { icon: 'check', background: 'good', foreground: 'canvas' },
  any: { background: 'ink', foreground: 'canvas' },
  without: { icon: 'x', background: 'bad', foreground: 'onBad' },
};

const WishChoice: FC<WishChoiceProps> = ({ wish, label, checked, onPress }) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * 0.7);
  const { icon, background, foreground } = LOOKS[wish];
  const color = checked ? foreground : 'ink';

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={checked}
      onPress={onPress}
      style={[
        styles.choice,
        place,
        { backgroundColor: checked ? colors[background] : colors.canvas },
      ]}
    >
      {icon === undefined ? (
        <Text variant="label" weight="regular" color={color}>
          {label}
        </Text>
      ) : (
        <Icon name={icon} size={19} color={color} />
      )}
    </Choice>
  );
};

const WishRow: FC<WishRowProps> = ({ label, index, chosen, onPick }) => {
  const words = useRoomForWords(100);
  const labels = useLabels();
  const names: Readonly<Record<Wish, string>> = {
    with: labels.withIt,
    any: labels.any,
    without: labels.withoutIt,
  };

  return (
    <PanelRow style={styles.row}>
      <Text
        weight={chosen === 'with' ? 'semibold' : 'regular'}
        style={[words, chosen === 'without' && styles.without]}
      >
        {label}
      </Text>
      <Group {...radioKeys} direction="row" role="radiogroup" aria-label={label}>
        {WISHES.map((wish) => (
          <WishChoice
            key={wish}
            wish={wish}
            label={names[wish]}
            checked={wish === chosen}
            onPress={() => onPick(index, wish)}
          />
        ))}
      </Group>
    </PanelRow>
  );
};

const MemoWishRow = memo(WishRow);

/** Lets people ask for something, rule it out, or leave it open. */
const WishFilter = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: WishFilterProps<Value>): ReactElement => {
  const pick = useStableHandler((index: number, wish: Wish): void => {
    const option = options[index];
    if (option !== undefined) onChange({ ...value, [option.value]: wish });
  });

  return (
    <Group role="group" aria-label={label}>
      {options.map((option, index) => (
        <MemoWishRow
          key={option.value}
          label={option.label}
          index={index}
          chosen={value[option.value] ?? 'any'}
          onPick={pick}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: { flexWrap: 'wrap', paddingEnd: 8 },
  without: { textDecorationLine: 'line-through' },
  choice: {
    minWidth: 48,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },
});

export { WishFilter, type Wish, type Wishes, type WishFilterProps };
