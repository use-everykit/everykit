import { useState, type FC } from 'react';

import { CommentThread, type ThreadComment } from '@everykit/ui';

const addReply = (
  comments: readonly ThreadComment[],
  id: string,
  reply: ThreadComment,
): readonly ThreadComment[] =>
  comments.map((comment) => ({
    ...comment,
    replies:
      comment.id === id
        ? [...(comment.replies ?? []), reply]
        : addReply(comment.replies ?? [], id, reply),
  }));

const CommentThreadExample: FC = () => {
  const [count, setCount] = useState<number>(0);
  const [comments, setComments] = useState<readonly ThreadComment[]>([
    {
      id: 'crack',
      author: 'Beatriz',
      when: '3 h',
      text: 'My bowls crack in the kiln. Same clay as always.',
      replies: [
        { id: 'dry', author: 'Henrik', when: '2 h', text: 'How long do you let them dry?' },
      ],
    },
  ]);

  const reply = (id: string, text: string): void => {
    setComments(addReply(comments, id, { id: `reply-${count}`, author: 'You', when: 'now', text }));
    setCount(count + 1);
  };

  return <CommentThread comments={comments} onReply={reply} />;
};

export { CommentThreadExample };
