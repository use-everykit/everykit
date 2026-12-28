import { type ColorName } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'plain' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonLook {
  readonly background?: ColorName;
  readonly foreground: ColorName;
}

const DISABLED: ButtonLook = { background: 'surface', foreground: 'muted' };

const LOOKS: Readonly<Record<ButtonVariant, ButtonLook>> = {
  primary: { background: 'primary', foreground: 'onPrimary' },
  secondary: { background: 'tint', foreground: 'onTint' },
  accent: { background: 'accent', foreground: 'onAccent' },
  outline: { foreground: 'ink' },
  plain: { foreground: 'ink' },
  danger: { background: 'bad', foreground: 'onBad' },
};

const HEIGHTS: Readonly<Record<ButtonSize, number>> = { small: 40, medium: 52, large: 62 };

/** Smaller buttons get tighter corners, in proportion to the corners of the theme. */
const CORNER_SCALE: Readonly<Record<ButtonSize, number>> = { small: 0.76, medium: 1, large: 1.18 };

const TOUCH_TARGET: number = 48;

const buttonLook = (variant: ButtonVariant, disabled: boolean): ButtonLook => {
  if (!disabled) return LOOKS[variant];
  return variant === 'plain' ? { foreground: DISABLED.foreground } : DISABLED;
};

/** How far touches count beyond the edge of a button that is lower than a fingertip. */
const extraTouchArea = (size: ButtonSize): number =>
  Math.max(0, (TOUCH_TARGET - HEIGHTS[size]) / 2);

export {
  buttonLook,
  CORNER_SCALE,
  extraTouchArea,
  HEIGHTS,
  type ButtonLook,
  type ButtonSize,
  type ButtonVariant,
};
