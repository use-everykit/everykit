import { Platform, type KeyDownEvent, type ViewProps } from 'react-native';

import { indexAfterKey } from './useArrowKeys';

const RADIOS: string = '[role="radio"]:not([aria-disabled="true"])';

const moveFocus = (event: KeyDownEvent): HTMLElement | undefined => {
  const { currentTarget: group } = event;
  if (!(group instanceof HTMLElement)) return undefined;
  const radios = Array.from(group.querySelectorAll<HTMLElement>(RADIOS));
  const index = radios.findIndex((radio) => radio === document.activeElement);
  if (index === -1) return undefined;
  const { key } = event.nativeEvent;
  const isMirrored = getComputedStyle(group).direction === 'rtl';
  const next =
    indexAfterKey(key, index, radios.length, 'row', isMirrored) ??
    indexAfterKey(key, index, radios.length, 'column', isMirrored);
  if (next === undefined) return undefined;
  event.preventDefault();
  radios[next]?.focus();
  return radios[next];
};

/** Props for a radio group. On the web the arrow keys then choose, as in a native one. */
const radioKeys: ViewProps =
  Platform.OS === 'web' ? { onKeyDown: (event) => moveFocus(event)?.click() } : {};

/** The same for radio buttons that close what they are in, which wait for the enter key. */
const radioFocusKeys: ViewProps =
  Platform.OS === 'web' ? { onKeyDown: (event) => void moveFocus(event) } : {};

/** The one radio button that the tab key stops at: the chosen one, or else the first. */
const tabStop = <Value extends string>(
  options: readonly { readonly value: Value }[],
  value: Value | undefined,
): Value | undefined =>
  options.some((option) => option.value === value) ? value : options[0]?.value;

export { radioFocusKeys, radioKeys, tabStop };
