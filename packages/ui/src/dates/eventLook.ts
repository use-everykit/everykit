import { type ColorName } from '../theme';

type EventLook = 'plain' | 'tint' | 'accent' | 'primary';

interface LookColors {
  readonly background: ColorName;
  readonly foreground: ColorName;
}

const eventColors: Readonly<Record<EventLook, LookColors>> = {
  plain: { background: 'surface', foreground: 'ink' },
  tint: { background: 'tint', foreground: 'onTint' },
  accent: { background: 'accent', foreground: 'onAccent' },
  primary: { background: 'primary', foreground: 'onPrimary' },
};

export { eventColors, type EventLook };
