import { type FC, type Ref } from 'react';
import { View, type HostInstance, type ViewProps } from 'react-native';

import { isAppleTv } from './isAppleTv';

interface FocusAreaProps extends ViewProps {
  readonly ref?: Ref<HostInstance> | undefined;
}

/** Props of react-native-tvos that React Native's types leave out. */
interface AreaProps extends ViewProps {
  readonly autoFocus?: boolean;
  readonly isTVSelectable?: boolean;
}

const AREA: AreaProps = isAppleTv
  ? { autoFocus: true, isTVSelectable: true, collapsable: false }
  : {};

/**
 * The remote of an Apple TV only looks straight ahead and misses what sits higher, lower or
 * further along. It cannot miss this view, which passes the focus on to what is inside. Elsewhere
 * it is a plain view.
 */
const FocusArea: FC<FocusAreaProps> = (props) => <View {...AREA} {...props} />;

export { FocusArea, type FocusAreaProps };
