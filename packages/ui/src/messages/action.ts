import { type IconName } from '../icons';

/** A button below a message. */
interface MessageAction {
  readonly label: string;
  readonly onPress: () => void;
  readonly icon?: IconName;
}

export { type MessageAction };
