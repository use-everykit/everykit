import { fireEvent, render, screen } from '@testing-library/react-native';

import { Chat } from '../Chat';
import { ChatPoll } from '../ChatPoll';
import { CommentThread } from '../CommentThread';
import { Message } from '../Message';
import { StoryRow } from '../StoryRow';

describe('Message', () => {
  it('can be sent again after it failed', async () => {
    const onRetry = jest.fn<void, []>();
    await render(
      <Message mine state="failed" onRetry={onRetry}>
        Did you find it?
      </Message>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Not sent, try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('reports the reaction that was pressed', async () => {
    const onReact = jest.fn<void, [string]>();
    await render(
      <Message
        reactions={[{ id: 'heart', icon: 'heart', label: 'Hearts', count: 1, mine: false }]}
        onReact={onReact}
      >
        Sorry!
      </Message>,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Hearts, 1' }));
    expect(onReact).toHaveBeenCalledWith('heart');
  });
});

describe('Chat', () => {
  const nour = { id: 'nour', name: 'Nour' };
  const messages = [
    { id: 'pitch', author: nour, day: '2027-01-09', text: 'Pitch 3 is under water' },
    { id: 'duck', author: nour, day: '2027-01-10', text: 'There is a duck' },
  ];

  it('names recent days and counts what is new', async () => {
    await render(<Chat me="tess" today="2027-01-10" unreadFrom="duck" messages={messages} />);
    expect(screen.getByText('Yesterday')).toBeOnTheScreen();
    expect(screen.getByText('Today')).toBeOnTheScreen();
    expect(screen.getByText('1 new message')).toBeOnTheScreen();
  });

  it('names the others only in a group', async () => {
    await render(<Chat me="tess" messages={messages} />);
    expect(screen.queryByText('Nour')).toBeNull();
    await screen.rerender(<Chat me="tess" group messages={messages} />);
    expect(screen.getAllByText('Nour')).toHaveLength(2);
  });
});

describe('ChatPoll', () => {
  it('takes the vote back when it is pressed again', async () => {
    const onChange = jest.fn<void, ['early' | 'late' | undefined]>();
    await render(
      <ChatPoll
        question="When?"
        value="early"
        onChange={onChange}
        options={[
          { value: 'early', label: 'Early', votes: 1 },
          { value: 'late', label: 'Late', votes: 0 },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('radio', { name: 'Late, 0 votes' }));
    expect(onChange).toHaveBeenLastCalledWith('late');
    await fireEvent.press(screen.getByRole('radio', { name: 'Early, 1 vote' }));
    expect(onChange).toHaveBeenLastCalledWith(undefined);
  });
});

describe('CommentThread', () => {
  it('sends an answer to the comment it was written under', async () => {
    const onReply = jest.fn<void, [string, string]>();
    await render(
      <CommentThread
        onReply={onReply}
        comments={[
          {
            id: 'bracket',
            author: 'Ngozi',
            when: '2 h',
            text: 'Does it hold a bike?',
            replies: [{ id: 'winters', author: 'Pavel', when: '1 h', text: 'It does.' }],
          },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Reply to Pavel' }));
    const send = screen.getByRole('button', { name: 'Send' });
    expect(send).toBeDisabled();
    await fireEvent.changeText(screen.getByLabelText('Reply to Pavel'), '  Thanks ');
    await fireEvent.press(send);
    expect(onReply).toHaveBeenCalledWith('winters', 'Thanks');
    expect(screen.queryByRole('button', { name: 'Send' })).toBeNull();
  });
});

describe('StoryRow', () => {
  it('says how many stories are new', async () => {
    const onPress = jest.fn<void, [string]>();
    await render(
      <StoryRow people={[{ id: 'tariq', name: 'Tariq', count: 5, seen: 2 }]} onPress={onPress} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Tariq, 3 new of 5' }));
    expect(onPress).toHaveBeenCalledWith('tariq');
  });
});
