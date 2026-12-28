import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Text } from '../base';
import { type MessageAction } from './action';

interface MessagePageProps {
  /** Above the title, such as a picture of what happened. */
  readonly top?: ReactNode;
  readonly title: string;
  readonly text?: string | undefined;
  /** Between the text and the buttons. */
  readonly children?: ReactNode;
  readonly action?: MessageAction | undefined;
  readonly isActionDisabled?: boolean;
  /** Another way out, shown more quietly. */
  readonly secondAction?: MessageAction | undefined;
}

/** What a full page message is made of, for the cases that have no component of their own. */
const MessagePage: FC<MessagePageProps> = ({
  top,
  title,
  text,
  children,
  action,
  isActionDisabled = false,
  secondAction,
}) => {
  return (
    <View style={styles.page}>
      {top}
      <Text variant="title">{title}</Text>
      {text !== undefined && <Text>{text}</Text>}
      {children}
      {action !== undefined && (
        <Button
          {...(action.icon !== undefined && { icon: action.icon })}
          disabled={isActionDisabled}
          onPress={action.onPress}
        >
          {action.label}
        </Button>
      )}
      {secondAction !== undefined && (
        <Button
          {...(secondAction.icon !== undefined && { icon: secondAction.icon })}
          variant="secondary"
          onPress={secondAction.onPress}
        >
          {secondAction.label}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { MessagePage, type MessagePageProps };
