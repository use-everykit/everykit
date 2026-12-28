import { type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, usePlaceStyle } from '../base';
import { RadioGroup, type RadioGroupProps } from '../choices';
import { useTheme } from '../theme';
import { type MessageAction } from './action';

interface PaymentFailedProps<Value extends string> extends RadioGroupProps<Value> {
  readonly title: string;
  /** Says whether any money was taken. */
  readonly text: string;
  readonly action: MessageAction;
}

const Header: FC<Pick<PaymentFailedProps<string>, 'title' | 'text'>> = ({ title, text }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View role="alert" style={[styles.header, place, { backgroundColor: colors.badTint }]}>
      <Text variant="heading" color="bad">
        {title}
      </Text>
      <Text color="bad">{text}</Text>
    </View>
  );
};

/** The reason, and other ways to pay. */
const PaymentFailed = <Value extends string>({
  title,
  text,
  action,
  ...choiceProps
}: PaymentFailedProps<Value>): ReactElement => {
  return (
    <Group>
      <Header title={title} text={text} />
      <RadioGroup {...choiceProps} />
      <Button disabled={choiceProps.value === undefined} onPress={action.onPress}>
        {action.label}
      </Button>
    </Group>
  );
};

const styles = StyleSheet.create({
  header: { gap: 4, paddingHorizontal: 16, paddingVertical: 16 },
});

export { PaymentFailed, type PaymentFailedProps };
