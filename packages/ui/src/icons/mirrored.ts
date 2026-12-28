import { type IconName } from './drawings';

/**
 * Icons that point along the reading direction, so they flip in right-to-left layouts.
 * Lists with numbers or ticks do not, as those would come out backwards.
 */
const mirrored: ReadonlySet<IconName> = new Set<IconName>([
  'next',
  'back',
  'backspace',
  'send',
  'reply',
  'reply-all',
  'forward',
  'undo',
  'redo',
  'sign-in',
  'sign-out',
  'external',
  'list',
  'align-start',
  'align-end',
  'queue',
  'indent',
  'outdent',
]);

export { mirrored };
