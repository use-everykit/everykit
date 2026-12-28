import { type ComponentType, type Ref } from 'react';
import {
  TextInput as NativeTextInput,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { isAppleTv } from './isAppleTv';
import { RemoteTextInput } from './RemoteTextInput';

interface InputProps extends TextInputProps {
  readonly ref?: Ref<TextInputInstance> | undefined;
}

/** React Native's TextInput, except on Apple TV, which uses RemoteTextInput.tsx. */
const TextInput: ComponentType<InputProps> = isAppleTv ? RemoteTextInput : NativeTextInput;

export { TextInput };
