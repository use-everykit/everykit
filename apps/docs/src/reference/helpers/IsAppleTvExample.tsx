import { useState, type FC } from 'react';

import { isAppleTv, TextField } from '@everykit/ui';

const IsAppleTvExample: FC = () => {
  const [note, setNote] = useState<string>('Good sound, but the third act drags.');

  return (
    <TextField
      label="Your review"
      value={note}
      onChange={setNote}
      lines={isAppleTv ? 1 : 4}
      hint={isAppleTv ? 'Press the field to write' : `${note.length} characters`}
    />
  );
};

export { IsAppleTvExample };
