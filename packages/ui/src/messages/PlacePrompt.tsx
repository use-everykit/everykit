import { type FC, type ReactNode } from 'react';

import { Button } from '../actions';
import { Group, Text } from '../base';
import { Card, Picture } from '../content';
import { TextField } from '../fields';
import { useLabels } from '../theme';

interface PlacePromptProps {
  readonly title: string;
  /** What the place is used for. */
  readonly text: string;
  /** Such as a map without a position. Fills the box it is in. */
  readonly picture?: ReactNode;
  /** The town or postcode that people type in place of sharing where they are. */
  readonly value: string;
  readonly onChange: (place: string) => void;
  readonly onSubmit: () => void;
  /** Asks the system for the location. */
  readonly onTurnOn: () => void;
}

const SHORTEST: number = 2;

/** Asks for the location, and takes the name of a town as well. */
const PlacePrompt: FC<PlacePromptProps> = ({
  title,
  text,
  picture,
  value,
  onChange,
  onSubmit,
  onTurnOn,
}) => {
  const labels = useLabels();
  const isTooShort = value.trim().length < SHORTEST;

  return (
    <Group>
      {picture !== undefined && <Picture height={150}>{picture}</Picture>}
      <Card>
        <Text variant="heading">{title}</Text>
        <Text>{text}</Text>
        <TextField
          label={labels.townOrPostcode}
          icon="pin"
          value={value}
          onChange={onChange}
          autoComplete="postal-address-locality"
          returnKeyType="done"
          onSubmitEditing={() => {
            if (!isTooShort) onSubmit();
          }}
        />
      </Card>
      <Group direction="row" equal>
        <Button variant="secondary" disabled={isTooShort} onPress={onSubmit}>
          {labels.useThis}
        </Button>
        <Button icon="location-arrow" onPress={onTurnOn}>
          {labels.turnOn}
        </Button>
      </Group>
    </Group>
  );
};

export { PlacePrompt, type PlacePromptProps };
