import { type FC } from 'react';
import { View } from 'react-native';

import { Text } from '../base';

interface ReadoutProps {
  readonly title: string;
  readonly detail: string;
}

/** Says in words what the chosen part of a chart shows. */
const Readout: FC<ReadoutProps> = ({ title, detail }) => {
  return (
    <View>
      <Text variant="title">{title}</Text>
      <Text>{detail}</Text>
    </View>
  );
};

export { Readout, type ReadoutProps };
