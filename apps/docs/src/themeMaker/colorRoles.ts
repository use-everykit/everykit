import { type ColorName } from '@everykit/ui';

interface ColorRole {
  readonly value: ColorName;
  readonly label: string;
  readonly detail: string;
  /** The color it is seen with, to work out the contrast. */
  readonly against: ColorName;
}

const role = (value: ColorName, detail: string, against: ColorName): ColorRole => ({
  value,
  label: value,
  detail,
  against,
});

/** All colors that a component can write or draw in. `scrim` and `hover` are only drawn over others. */
const COLOR_ROLES: readonly ColorRole[] = [
  role('primary', 'The main button, and the chosen tab or chip', 'onPrimary'),
  role('onPrimary', 'Text on primary', 'primary'),
  role('accent', 'The second color', 'onAccent'),
  role('onAccent', 'Text on accent', 'accent'),
  role('tint', 'Quiet buttons, and the chosen row of a list', 'onTint'),
  role('onTint', 'Text on tint', 'tint'),
  role('canvas', 'Behind everything', 'ink'),
  role('surface', 'Behind fields, rows and cards', 'ink'),
  role('ink', 'Text', 'canvas'),
  role('muted', 'Text that matters less', 'surface'),
  role('line', 'Borders and lines', 'canvas'),
  role('good', 'It went well', 'goodTint'),
  role('goodTint', 'Behind good', 'good'),
  role('warn', 'Look out', 'warnTint'),
  role('warnTint', 'Behind warn', 'warn'),
  role('bad', 'It failed, and buttons that delete', 'badTint'),
  role('onBad', 'Text on bad', 'bad'),
  role('badTint', 'Behind bad', 'bad'),
  role('note', 'Good to know', 'noteTint'),
  role('noteTint', 'Behind note', 'note'),
];

export { COLOR_ROLES, type ColorRole };
