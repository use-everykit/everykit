import { type ReactNode } from 'react';

interface OpenModal {
  readonly id: string;
  readonly content: ReactNode;
}

/** The open modals of a window, the last one on top. */
interface ModalStore {
  readonly open: () => readonly OpenModal[];
  readonly show: (id: string, content: ReactNode) => void;
  readonly remove: (id: string) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

const createModalStore = (): ModalStore => {
  const listeners = new Set<() => void>();
  let modals: readonly OpenModal[] = [];

  const change = (next: readonly OpenModal[]): void => {
    modals = next;
    listeners.forEach((listener) => listener());
  };

  return {
    open: () => modals,
    show: (id, content): void => {
      const isOpen = modals.some((modal) => modal.id === id);
      change(
        isOpen
          ? modals.map((modal) => (modal.id === id ? { id, content } : modal))
          : [...modals, { id, content }],
      );
    },
    remove: (id): void => {
      if (modals.some((modal) => modal.id === id)) change(modals.filter((m) => m.id !== id));
    },
    subscribe: (listener): (() => void) => {
      listeners.add(listener);
      return (): void => {
        listeners.delete(listener);
      };
    },
  };
};

export { createModalStore, type ModalStore, type OpenModal };
