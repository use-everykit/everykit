import { codegenNativeCommands, type HostInstance } from 'react-native';

interface ViewCommands {
  readonly focus: (view: HostInstance) => void;
}

/** The `focus()` of a plain view does nothing. */
const { focus: takeFocus } = codegenNativeCommands<ViewCommands>({ supportedCommands: ['focus'] });

export { takeFocus };
