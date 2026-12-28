import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useState,
  type FC,
  type ReactNode,
} from 'react';

type LayerEdge = 'top' | 'bottom';
type RenderLayer = (edge: LayerEdge) => ReactNode;

interface TopLayerValue {
  readonly render: RenderLayer;
  /** The overlay that opened last. */
  readonly top: string | undefined;
  /** Returns how to leave again. */
  readonly enter: (id: string) => () => void;
}

interface TopLayerProviderProps {
  /** Draws what stays above everything, such as a toast. */
  readonly render: RenderLayer;
  readonly children: ReactNode;
}

const TopLayerContext = createContext<TopLayerValue | null>(null);

/** Overlays are windows of their own on the phone, so the content moves into the top one. */
const TopLayerProvider: FC<TopLayerProviderProps> = ({ render, children }) => {
  const [open, setOpen] = useState<readonly string[]>([]);
  const [enter] = useState<TopLayerValue['enter']>(() => (id: string) => {
    setOpen((ids) => [...ids, id]);
    return (): void => setOpen((ids) => ids.filter((other) => other !== id));
  });

  return (
    <TopLayerContext value={{ render, top: open.at(-1), enter }}>
      {children}
      {open.length === 0 && render('bottom')}
    </TopLayerContext>
  );
};

interface TopLayerProps {
  readonly edge: LayerEdge;
}

/** Goes into an overlay while that is open. */
const TopLayer: FC<TopLayerProps> = ({ edge }) => {
  const id = useId();
  const layer = useContext(TopLayerContext);
  const enter = layer?.enter;

  useLayoutEffect(() => enter?.(id), [enter, id]);

  return layer?.top === id ? layer.render(edge) : null;
};

export { TopLayer, TopLayerProvider, type LayerEdge, type TopLayerProviderProps };
