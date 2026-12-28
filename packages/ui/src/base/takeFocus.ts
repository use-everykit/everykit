import { type HostInstance } from 'react-native';

/** The Mac needs a command of its own, see takeFocus.macos.ts. */
const takeFocus = (view: HostInstance): void => view.focus();

export { takeFocus };
