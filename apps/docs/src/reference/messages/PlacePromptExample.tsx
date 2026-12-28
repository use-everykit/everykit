import { useState, type FC } from 'react';

import { PlacePrompt, useToast } from '@everykit/ui';

const PlacePromptExample: FC = () => {
  const showToast = useToast();
  const [place, setPlace] = useState<string>('');

  return (
    <PlacePrompt
      title="Find a pharmacy near you"
      text="Your location stays on this phone. You can also type a city."
      value={place}
      onChange={setPlace}
      onSubmit={() => showToast(`Looking around ${place}`)}
      onTurnOn={() => showToast('Asking for your location')}
    />
  );
};

export { PlacePromptExample };
