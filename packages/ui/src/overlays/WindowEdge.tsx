import { type FC, type ReactNode } from 'react';

import { type LayerEdge } from '../base';

interface WindowEdgeProps {
  readonly edge: LayerEdge;
  readonly children: ReactNode;
}

/** The provider fills the window of an app, so its own edges will do. */
const WindowEdge: FC<WindowEdgeProps> = ({ children }) => children;

export { WindowEdge, type WindowEdgeProps };
