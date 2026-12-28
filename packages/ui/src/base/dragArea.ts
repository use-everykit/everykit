import { Platform, type ViewProps } from 'react-native';

/**
 * For a view that handles sideways drags, so that they do not go back a page on iOS.
 * The native part looks for this name, see UIView+DragArea.mm.
 */
const dragArea: ViewProps = Platform.OS === 'ios' ? { nativeID: 'everykit-drag-area' } : {};

export { dragArea };
