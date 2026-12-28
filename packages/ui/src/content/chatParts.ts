import { type Person } from './AvatarGroup';
import { type MessageProps } from './Message';

interface ChatAuthor extends Person {
  readonly id: string;
}

interface ChatMessage extends Pick<MessageProps, 'state' | 'readAt' | 'replyTo' | 'reactions'> {
  readonly id: string;
  readonly author: ChatAuthor;
  readonly text: string;
  /** The ISO day it was sent on. */
  readonly day: string;
}

/** What a chat shows from top to bottom. */
type ChatPart =
  | { readonly type: 'day'; readonly day: string }
  | { readonly type: 'unread'; readonly count: number }
  | {
      readonly type: 'run';
      readonly author: ChatAuthor;
      readonly messages: readonly ChatMessage[];
    };

/** Puts messages that one person sent after each other together, until a day or the unread ones start. */
const chatParts = (
  messages: readonly ChatMessage[],
  unreadFrom: string | undefined,
): readonly ChatPart[] => {
  const parts: ChatPart[] = [];
  let run: ChatMessage[] = [];
  messages.forEach((message, index) => {
    if (message.day !== messages[index - 1]?.day) parts.push({ type: 'day', day: message.day });
    if (message.id === unreadFrom) {
      parts.push({ type: 'unread', count: messages.length - index });
    }
    const last = parts.at(-1);
    if (last?.type === 'run' && last.author.id === message.author.id) {
      run.push(message);
    } else {
      run = [message];
      parts.push({ type: 'run', author: message.author, messages: run });
    }
  });
  return parts;
};

export { chatParts, type ChatAuthor, type ChatMessage, type ChatPart };
