import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';

import { useStableHandler } from '../base';
import { useLabels } from '../theme';
import { useConfirm } from './confirm';

interface UnsavedChangesOptions {
  /** What would be lost, such as "You took two guests off the list.". */
  readonly message: string;
  /**
   * Leaves the screen after a yes to the back button of Android. Leave it out when the router
   * already asks for that button.
   */
  readonly onBack?: () => void;
}

const warnBrowser = (event: BeforeUnloadEvent): void => event.preventDefault();

/**
 * Asks before changes get lost. Call the answer before leaving: `if (await canLeave()) goBack();`
 * It does not know the router, so a swipe back on iPhone has to be held up there, for example with
 * `usePreventRemove` of React Navigation. Browsers ask in their own words when a tab is closed.
 */
const useUnsavedChanges = (
  isDirty: boolean,
  { message, onBack }: UnsavedChangesOptions,
): (() => Promise<boolean>) => {
  const confirm = useConfirm();
  const labels = useLabels();
  const handlesBack = onBack !== undefined;

  const canLeave = async (): Promise<boolean> =>
    !isDirty ||
    (await confirm({ title: labels.leaveUnsaved, message, action: labels.leave, danger: true }));

  const goBack = useStableHandler(() => {
    void canLeave().then((isSure) => {
      if (isSure) onBack?.();
    });
  });

  useEffect(() => {
    if (!isDirty || !handlesBack || Platform.OS !== 'android') return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      goBack();
      return true;
    });
    return (): void => subscription.remove();
  }, [isDirty, handlesBack, goBack]);

  useEffect(() => {
    if (!isDirty || Platform.OS !== 'web') return undefined;
    window.addEventListener('beforeunload', warnBrowser);
    return (): void => window.removeEventListener('beforeunload', warnBrowser);
  }, [isDirty]);

  return canLeave;
};

export { useUnsavedChanges, type UnsavedChangesOptions };
