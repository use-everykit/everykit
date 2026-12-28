import { chatParts, type ChatMessage } from '../chatParts';

const NOUR = { id: 'nour', name: 'Nour' };
const TESS = { id: 'tess', name: 'Tess' };

const message = (id: string, author: typeof NOUR, day = '2027-01-09'): ChatMessage => ({
  id,
  author,
  day,
  text: id,
});

const outline = (messages: readonly ChatMessage[], unreadFrom?: string): readonly string[] =>
  chatParts(messages, unreadFrom).map((part) => {
    if (part.type === 'day') return part.day;
    if (part.type === 'unread') return `${part.count} unread`;
    return part.messages.map(({ id }) => id).join('+');
  });

describe('chatParts', () => {
  it('joins what one person sends in a row', () => {
    const messages = [message('a', NOUR), message('b', NOUR), message('c', TESS)];
    expect(outline(messages)).toEqual(['2027-01-09', 'a+b', 'c']);
  });

  it('starts over on a new day', () => {
    const messages = [message('a', NOUR), message('b', NOUR, '2027-01-10')];
    expect(outline(messages)).toEqual(['2027-01-09', 'a', '2027-01-10', 'b']);
  });

  it('splits a run where the unread messages start', () => {
    const messages = [message('a', NOUR), message('b', NOUR), message('c', NOUR)];
    expect(outline(messages, 'b')).toEqual(['2027-01-09', 'a', '2 unread', 'b+c']);
  });
});
