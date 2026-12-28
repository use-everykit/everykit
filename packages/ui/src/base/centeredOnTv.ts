import { type ViewProps } from 'react-native';

import { isAppleTv } from './isAppleTv';

/** Props of react-native-tvos that React Native's types leave out. */
interface RowProps extends ViewProps {
  readonly scrollSnapAlign?: 'center';
}

interface ListProps extends ViewProps {
  readonly snapToAlignment?: 'item';
}

const CENTERS_ROWS: ListProps = { snapToAlignment: 'item' };

/** For a small list, which would otherwise leave a row half visible at its edge. */
const centersRowsOnTv: ViewProps = isAppleTv ? CENTERS_ROWS : {};

/** For a focusable view, or a parent of it that has to stay visible. */
const centeredOnTv: RowProps = isAppleTv ? { scrollSnapAlign: 'center' } : {};

export { centeredOnTv, centersRowsOnTv };
