import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Counter, type CounterProps } from '../actions';
import { Text, useRoomForWords } from '../base';

type StepperProps = Omit<CounterProps, 'variant'>;

const Stepper: FC<StepperProps> = (props) => {
  const words = useRoomForWords(64);
  return (
    <View style={styles.row}>
      <Text style={words}>{props.label}</Text>
      <Counter {...props} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 48,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    columnGap: 13,
    rowGap: 6,
  },
});

export { Stepper, type StepperProps };
