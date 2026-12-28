import { type CSSProperties, type FC } from 'react';

import { type WindowEdgeProps } from './WindowEdge';

const EDGE: CSSProperties = { position: 'fixed', insetInline: 0, zIndex: 2 };

/** A page can be longer than the window, and a toast belongs to what is in view. */
const WindowEdge: FC<WindowEdgeProps> = ({ edge, children }) => (
  <div style={{ ...EDGE, [edge]: 0 }}>{children}</div>
);

export { WindowEdge };
