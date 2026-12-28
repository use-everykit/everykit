import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Message } from '@everykit/ui';

const MessageExample: FC = () => {
  const [isLiked, setIsLiked] = useState<boolean>(false);

  return (
    <View style={styles.chat}>
      <Message
        author="Tariq"
        reactions={[
          { id: 'like', icon: 'thumb-up', label: 'Likes', count: isLiked ? 3 : 2, mine: isLiked },
        ]}
        onReact={() => setIsLiked(!isLiked)}
      >
        The train is 20 minutes late, so start without me.
      </Message>
      <Message
        mine
        replyTo={{ author: 'Tariq', text: 'The train is 20 minutes late' }}
        state="read"
        readAt="18:42"
      >
        We will keep a plate warm.
      </Message>
    </View>
  );
};

const styles = StyleSheet.create({
  chat: { gap: 12 },
});

export { MessageExample };
