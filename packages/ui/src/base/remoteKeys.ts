import { DeviceEventEmitter, NativeModules } from 'react-native';

/** What React Native sends for the buttons of a remote, and on Android for the arrows of a keyboard. */
interface RemoteKey {
  /** Such as `left`. An Apple TV has `longLeft` and `swipeLeft` too. */
  readonly eventType: string;
  /** 0 when a button goes down and 1 when it comes up. A swipe has none. */
  readonly eventKeyAction?: number;
}

type OnRemoteKey = (key: RemoteKey) => void;

interface RemoteModule {
  readonly addListener: (eventType: string) => void;
  readonly removeListeners: (count: number) => void;
}

interface RemoteModules {
  readonly TVNavigationEventEmitter?: RemoteModule;
}

/** An Apple TV sends nothing until someone listens through this. Android does without. */
const { TVNavigationEventEmitter: remote }: RemoteModules = NativeModules;

const KEY = 'onHWKeyEvent';

/** Returns what ends it. */
const listenToRemote = (onKey: OnRemoteKey): (() => void) => {
  remote?.addListener(KEY);
  const keys = DeviceEventEmitter.addListener(KEY, onKey);
  return (): void => {
    keys.remove();
    remote?.removeListeners(1);
  };
};

export { listenToRemote, type OnRemoteKey, type RemoteKey };
