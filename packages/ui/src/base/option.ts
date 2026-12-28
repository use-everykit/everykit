import { type IconName } from '../icons';

interface Option<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly icon?: IconName;
}

interface IconOption<Value extends string> extends Option<Value> {
  readonly icon: IconName;
}

export { type IconOption, type Option };
