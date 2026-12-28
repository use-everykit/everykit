import { type FC } from 'react';

import { Text, type TextProps } from '../base';
import { splitJoined } from './joinLetters';

interface HighlightProps extends Omit<TextProps, 'children'> {
  readonly children: string;
  /** The part to make bold, in any case. */
  readonly match: string;
}

const Highlight: FC<HighlightProps> = ({ children, match, ...textProps }) => {
  const start = match === '' ? -1 : children.toLowerCase().indexOf(match.toLowerCase());
  if (start < 0) return <Text {...textProps}>{children}</Text>;

  const [before, found, after] = splitJoined(children, start, start + match.length);
  return (
    <Text {...textProps}>
      {before}
      <Text weight="semibold">{found}</Text>
      {after}
    </Text>
  );
};

export { Highlight, type HighlightProps };
