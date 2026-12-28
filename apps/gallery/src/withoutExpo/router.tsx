import {
  createContext,
  useContext,
  useDeferredValue,
  useState,
  type FC,
  type ReactNode,
} from 'react';

/** The few things the gallery uses from expo-router, which has no Mac version. */
interface Router {
  readonly push: (path: string) => void;
  readonly replace: (path: string) => void;
  readonly back: () => void;
  readonly canGoBack: () => boolean;
}

const RouterContext = createContext<Router | null>(null);

const PathContext = createContext<string>('/');

interface RouteProviderProps {
  readonly children: ReactNode;
}

const RouteProvider: FC<RouteProviderProps> = ({ children }) => {
  const [path, setPath] = useState<string>('/');

  // Made once, so that a new path does not redraw every link.
  const [router] = useState<Router>(() => {
    let paths: readonly string[] = ['/'];
    const open = (next: readonly string[]): void => {
      paths = next;
      setPath(next.at(-1) ?? '/');
    };

    return {
      push: (next): void => open([...paths, next]),
      replace: (next): void => open([...paths.slice(0, -1), next]),
      back: (): void => {
        if (paths.length > 1) open(paths.slice(0, -1));
      },
      canGoBack: (): boolean => paths.length > 1,
    };
  });

  return (
    <RouterContext value={router}>
      <PathContext value={path}>{children}</PathContext>
    </RouterContext>
  );
};

const useRouter = (): Router => {
  const router = useContext(RouterContext);
  if (router === null) throw new Error('The router needs a RouteProvider above it.');
  return router;
};

const usePathname = (): string => useContext(PathContext);

interface OpenPageProps {
  readonly children: (path: string) => ReactNode;
}

/** Lets the link light up first, and then draws the page it leads to. */
const OpenPage: FC<OpenPageProps> = ({ children }) => {
  const path = useDeferredValue(usePathname());

  return <PathContext value={path}>{children(path)}</PathContext>;
};

const useLocalSearchParams = (): Record<string, string> => ({});

const Nothing: FC = () => null;

const Stack = { Screen: Nothing };

export {
  Nothing as Redirect,
  OpenPage,
  RouteProvider,
  Stack,
  useLocalSearchParams,
  usePathname,
  useRouter,
};
