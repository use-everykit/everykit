import { createContext, useCallback, useContext, useState, type FC, type ReactNode } from 'react';

import { Button } from '../actions';
import { Group } from '../base';
import { useLabels } from '../theme';
import { Dialog } from './Dialog';

interface Question {
  readonly title: string;
  readonly message?: string;
  /** What happens on yes, such as "Delete". */
  readonly action: string;
  readonly danger?: boolean;
}

type Confirm = (question: Question) => Promise<boolean>;

interface OpenQuestion extends Question {
  readonly answer: (isConfirmed: boolean) => void;
}

interface ConfirmProviderProps {
  readonly children: ReactNode;
}

const ConfirmContext = createContext<Confirm | null>(null);

const ConfirmProvider: FC<ConfirmProviderProps> = ({ children }) => {
  const labels = useLabels();
  const [question, setQuestion] = useState<OpenQuestion | null>(null);

  const confirm = useCallback<Confirm>(
    (asked) =>
      new Promise<boolean>((resolve) => {
        setQuestion((open) => {
          open?.answer(false);
          return { ...asked, answer: resolve };
        });
      }),
    [],
  );

  const close = (isConfirmed: boolean): void => {
    question?.answer(isConfirmed);
    setQuestion(null);
  };

  return (
    <ConfirmContext value={confirm}>
      {children}
      {question !== null && (
        <Dialog
          open
          title={question.title}
          onClose={() => close(false)}
          actions={
            <Group direction="row" equal>
              <Button variant="secondary" onPress={() => close(false)}>
                {labels.cancel}
              </Button>
              <Button
                variant={question.danger === true ? 'danger' : 'primary'}
                onPress={() => close(true)}
              >
                {question.action}
              </Button>
            </Group>
          }
        >
          {question.message}
        </Dialog>
      )}
    </ConfirmContext>
  );
};

/** Asks a yes or no question: `if (await confirm({ title, action: 'Delete' })) remove();` */
const useConfirm = (): Confirm => {
  const confirm = useContext(ConfirmContext);
  if (confirm === null) throw new Error('useConfirm needs an EverykitProvider above it.');
  return confirm;
};

export { ConfirmProvider, useConfirm, type Confirm, type Question };
