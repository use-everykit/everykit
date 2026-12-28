import { memo, type FC, type ReactElement } from 'react';

import {
  CheckMark,
  Choice,
  Group,
  radioKeys,
  tabStop,
  toggled,
  useStableHandler,
  type Option,
} from '../base';
import { RadioMark } from '../choices';
import { useTheme } from '../theme';
import { RowContent } from './RowContent';
import { useRowStyle } from './useRowStyle';

interface ChoiceBase<Value extends string> {
  /** Read aloud by screen readers. */
  readonly label: string;
  readonly options: readonly Option<Value>[];
}

interface OneOf<Value extends string> extends ChoiceBase<Value> {
  readonly several?: false;
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
}

interface SeveralOf<Value extends string> extends ChoiceBase<Value> {
  readonly several: true;
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

type WatchChoiceProps<Value extends string> = OneOf<Value> | SeveralOf<Value>;

interface ChoiceRowProps {
  readonly role: 'checkbox' | 'radio';
  readonly label: string;
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const ChoiceRow: FC<ChoiceRowProps> = ({ role, label, index, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const row = useRowStyle();

  return (
    <Choice
      role={role}
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[row, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <RowContent
        start={role === 'radio' ? <RadioMark checked={checked} /> : <CheckMark checked={checked} />}
        title={label}
        color={checked ? 'onTint' : 'ink'}
      />
    </Choice>
  );
};

const MemoChoiceRow = memo(ChoiceRow);

interface WatchChoiceComponent {
  <Value extends string>(props: OneOf<Value>): ReactElement;
  <Value extends string>(props: SeveralOf<Value>): ReactElement;
}

/** Picks one, or any number with `several`. */
const WatchChoice: WatchChoiceComponent = <Value extends string>(
  props: WatchChoiceProps<Value>,
): ReactElement => {
  const { label, options, several = false, value } = props;
  const chosen = typeof value === 'string' ? [value] : (value ?? []);
  const stop = tabStop(options, chosen[0]);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option === undefined) return;
    if (props.several === true) props.onChange(toggled(props.value, option.value));
    else props.onChange(option.value);
  });

  return (
    <Group {...(!several && radioKeys)} role={several ? 'group' : 'radiogroup'} aria-label={label}>
      {options.map((option, index) => (
        <MemoChoiceRow
          key={option.value}
          role={several ? 'checkbox' : 'radio'}
          label={option.label}
          index={index}
          checked={chosen.includes(option.value)}
          isTabStop={several || option.value === stop}
          onPick={pick}
        />
      ))}
    </Group>
  );
};

export { WatchChoice, type WatchChoiceProps };
