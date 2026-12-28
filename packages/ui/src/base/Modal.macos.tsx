import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FC,
  type ReactNode,
} from 'react';
import { StyleSheet, View, type HostInstance, type ModalProps } from 'react-native';

import {
  BothSchemesContext,
  DirectionContext,
  LabelsContext,
  LocaleContext,
  ThemeContext,
} from '../theme';
import { claimKeys, NO_SYSTEM_RING } from './macKeys';
import { createModalStore, type ModalStore } from './modalStore';
import { takeFocus } from './takeFocus.macos';
import { WindowSizeContext, type WindowSize } from './windowSize.macos';

interface ModalProviderProps {
  readonly children: ReactNode;
}

interface ModalWindowProps {
  readonly label: string | undefined;
  readonly onEscape: ModalProps['onRequestClose'];
  readonly children: ReactNode;
}

interface ModalPlace {
  readonly store: ModalStore;
  /** Off below a second EverykitProvider, which may fill only a part of the window. */
  readonly isWindow: boolean;
}

const ModalContext = createContext<ModalPlace | null>(null);

/** Keeps the tab key inside, see NSView+React.swift. The Mac does not pass on aria-modal. */
const MODAL_ID = 'EverykitModal';
/** In milliseconds. */
const FIELD_FIRST: number = 60;

/** Has the keyboard from the start, so that the escape key works before anything is pressed. */
const ModalWindow: FC<ModalWindowProps> = ({ label, onEscape, children }) => {
  const view = useRef<HostInstance>(null);
  const hasFocus = useRef<boolean>(false);

  useEffect(() => {
    // A field inside may take the keyboard by itself.
    const timer = setTimeout(() => {
      if (view.current !== null && !hasFocus.current) takeFocus(view.current);
    }, FIELD_FIRST);
    return (): void => clearTimeout(timer);
  }, []);

  return (
    <View
      ref={view}
      {...NO_SYSTEM_RING}
      {...claimKeys('Escape')}
      focusable
      onFocus={() => {
        hasFocus.current = true;
      }}
      nativeID={MODAL_ID}
      aria-modal
      aria-label={label}
      onKeyDown={(event): void => {
        if (event.nativeEvent.key === 'Escape') void onEscape?.({ ...event, nativeEvent: null });
      }}
      style={StyleSheet.absoluteFill}
    >
      {children}
    </View>
  );
};

/**
 * React Native has no modals on the Mac. This hands its content to the outlet at the end of the
 * page. Contexts from between the EverykitProvider and the modal do not reach it there.
 */
const Modal: FC<ModalProps> = ({
  visible = true,
  onRequestClose,
  'aria-label': label,
  children,
}) => {
  const id = useId();
  const store = useContext(ModalContext)?.store;
  const theme = useContext(ThemeContext);
  const bothSchemes = useContext(BothSchemesContext);
  const locale = useContext(LocaleContext);
  const labels = useContext(LabelsContext);
  const direction = useContext(DirectionContext);

  useLayoutEffect(() => {
    if (!visible) {
      store?.remove(id);
      return;
    }
    store?.show(
      id,
      <BothSchemesContext value={bothSchemes}>
        <ThemeContext value={theme}>
          <LocaleContext value={locale}>
            <LabelsContext value={labels}>
              <DirectionContext value={direction}>
                <ModalWindow label={label} onEscape={onRequestClose}>
                  {children}
                </ModalWindow>
              </DirectionContext>
            </LabelsContext>
          </LocaleContext>
        </ThemeContext>
      </BothSchemesContext>,
    );
  });

  useLayoutEffect(() => (): void => store?.remove(id), [store, id]);

  return null;
};

const Measured: FC<ModalProviderProps> = ({ children }) => {
  const [size, setSize] = useState<WindowSize | null>(null);

  return (
    <View
      onLayout={({ nativeEvent }) => {
        const { width, height } = nativeEvent.layout;
        setSize({ width, height });
      }}
      style={styles.window}
    >
      <WindowSizeContext value={size}>{children}</WindowSizeContext>
    </View>
  );
};

/** One for the whole window, also with a second EverykitProvider inside the first. */
const ModalProvider: FC<ModalProviderProps> = ({ children }) => {
  const outer = useContext(ModalContext);
  const [own] = useState<ModalStore>(createModalStore);
  const place = useMemo<ModalPlace>(
    () => (outer === null ? { store: own, isWindow: true } : { ...outer, isWindow: false }),
    [outer, own],
  );

  return (
    <ModalContext value={place}>
      {place.isWindow ? <Measured>{children}</Measured> : children}
    </ModalContext>
  );
};

const Windows: FC<{ readonly store: ModalStore }> = ({ store }) =>
  useSyncExternalStore(store.subscribe, store.open).map(({ id, content }) => (
    <Fragment key={id}>{content}</Fragment>
  ));

/** Where the modals appear: over everything, and inside what toasts and questions need. */
const ModalOutlet: FC = () => {
  const place = useContext(ModalContext);

  return place?.isWindow === true ? <Windows store={place.store} /> : null;
};

const styles = StyleSheet.create({
  window: { flex: 1 },
});

export { Modal, ModalOutlet, ModalProvider };
