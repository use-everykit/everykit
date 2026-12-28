import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { TabBar, Text, type TabOption } from '@everykit/ui';

type Page = 'home' | 'find' | 'chats' | 'me';

const PAGES: readonly TabOption<Page>[] = [
  { value: 'home', label: 'Home', icon: 'home' },
  { value: 'find', label: 'Find', icon: 'search' },
  { value: 'chats', label: 'Chats', icon: 'chat', badge: 3 },
  { value: 'me', label: 'Me', icon: 'user' },
];

const TITLES: Readonly<Record<Page, string>> = {
  home: 'Tools to borrow today',
  find: 'Find a tool nearby',
  chats: 'Three new messages',
  me: 'Your ladder is lent out',
};

const TabBarExample: FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [offers, setOffers] = useState<number>(0);

  return (
    <View>
      <View style={styles.page}>
        <Text variant="heading">{TITLES[page]}</Text>
        <Text color="muted">{`Tools you offer: ${offers}`}</Text>
      </View>
      <TabBar
        label="Main pages"
        options={PAGES}
        value={page}
        onChange={setPage}
        action={{ icon: 'plus', label: 'Offer a tool', onPress: () => setOffers(offers + 1) }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { alignItems: 'center', justifyContent: 'center', gap: 4, height: 150 },
});

export { TabBarExample };
