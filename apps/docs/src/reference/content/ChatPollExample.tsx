import { useState, type FC } from 'react';

import { ChatPoll, type PollOption } from '@everykit/ui';

type Film = 'western' | 'heist' | 'space';

const VOTES: readonly PollOption<Film>[] = [
  { value: 'western', label: 'The old western', votes: 2 },
  { value: 'heist', label: 'The heist one', votes: 4 },
  { value: 'space', label: 'Anything in space', votes: 1 },
];

const ChatPollExample: FC = () => {
  const [film, setFilm] = useState<Film>();

  return (
    <ChatPoll
      question="Which film on Friday?"
      options={VOTES.map((option) =>
        option.value === film ? { ...option, votes: option.votes + 1 } : option,
      )}
      note="ends tonight"
      value={film}
      onChange={setFilm}
    />
  );
};

export { ChatPollExample };
