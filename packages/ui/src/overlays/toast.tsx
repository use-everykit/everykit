import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FC,
  type ReactNode,
} from 'react';
import { StyleSheet, View } from 'react-native';

import { TopLayerProvider, useInsets } from '../base';
import { ToastCard, type ToastCardProps, type ToastOptions } from './ToastCard';
import { WindowEdge } from './WindowEdge';

type ShowToast = (message: string, options?: ToastOptions) => void;

interface Toast {
  readonly card: Omit<ToastCardProps, 'onClose'>;
  readonly shownAt: number;
}

interface ToastProviderProps {
  readonly children: ReactNode;
}

const SHORT: number = 4000;
const LONG: number = 8000;

const ToastContext = createContext<ShowToast | null>(null);

const ToastProvider: FC<ToastProviderProps> = ({ children }) => {
  const insets = useInsets();
  const [toast, setToast] = useState<Toast | null>(null);

  const show = useCallback<ShowToast>(
    (message, options) => setToast({ card: { ...options, message }, shownAt: Date.now() }),
    [],
  );

  useEffect((): (() => void) | undefined => {
    if (toast === null) return undefined;
    const timer = setTimeout(() => setToast(null), toast.card.action === undefined ? SHORT : LONG);
    return (): void => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={show}>
      <TopLayerProvider
        render={(edge) =>
          toast !== null && (
            <WindowEdge edge={edge}>
              <View
                style={[
                  styles.area,
                  edge === 'top' ? { top: insets.top + 16 } : { bottom: insets.bottom + 16 },
                ]}
              >
                <ToastCard key={toast.shownAt} {...toast.card} onClose={() => setToast(null)} />
              </View>
            </WindowEdge>
          )
        }
      >
        {children}
      </TopLayerProvider>
    </ToastContext>
  );
};

/**
 * Shows a short message at the bottom of the screen, or at the top while a sheet is open. A new one
 * replaces the last.
 */
const useToast = (): ShowToast => {
  const show = useContext(ToastContext);
  if (show === null) throw new Error('useToast needs an EverykitProvider above it.');
  return show;
};

const styles = StyleSheet.create({
  area: {
    position: 'absolute',
    zIndex: 2,
    start: 16,
    end: 16,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
});

export { ToastProvider, useToast, type ShowToast, type ToastOptions };
