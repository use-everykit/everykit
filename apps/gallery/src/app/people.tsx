import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Avatar,
  AvatarGroup,
  Chat,
  ChatPoll,
  CommentThread,
  ContactCard,
  Leaderboard,
  LinkPreview,
  ListItem,
  Message,
  NotificationList,
  Review,
  StoryRow,
  useToast,
  type ThreadComment,
} from '@everykit/ui';

import { Page, Section, Town } from '@/components';
import { homeText, peopleText, useLanguage, useText } from '@/i18n';

type PaintDay = 'early' | 'lunch' | 'sunday';

const TODAY: string = '2027-01-10';

const TEAM_CHAT = [
  { id: 'pitch', from: 'nour', day: '2027-01-09' },
  { id: 'duck', from: 'nour', day: '2027-01-09' },
  { id: 'school', from: 'me', day: '2027-01-09' },
  { id: 'yes', from: 'coach', day: TODAY },
  { id: 'shoes', from: 'coach', day: TODAY },
] as const;

const REACTIONS = [
  { id: 'laugh', icon: 'face-happy', others: 3 },
  { id: 'heart', icon: 'heart', others: 1 },
  { id: 'thumb', icon: 'thumb-up', others: 2 },
] as const;

const STORIES = [
  { id: 'malik', count: 3 },
  { id: 'freya', count: 1 },
  { id: 'tariq', count: 5 },
  { id: 'lucia', count: 2 },
] as const;

const NOTIFICATIONS = [
  { id: 'seeds', icon: 'chat' },
  { id: 'cold', icon: 'thermometer' },
  { id: 'joined', icon: 'users' },
] as const;

const PLAYERS = [
  { id: 'first', score: 2940, variant: 'accent' },
  { id: 'second', score: 2815 },
  { id: 'third', score: 2790 },
  { id: 'fourth', score: 1980 },
  { id: 'fifth', score: 1462 },
  { id: 'me', score: 1440 },
  { id: 'seventh', score: 1431 },
  { id: 'eighth', score: 1200 },
] as const;

const withReply = (
  comments: readonly ThreadComment[],
  id: string,
  reply: ThreadComment,
): readonly ThreadComment[] =>
  comments.map((comment) => {
    const { replies = [] } = comment;
    return {
      ...comment,
      replies: comment.id === id ? [...replies, reply] : withReply(replies, id, reply),
    };
  });

const Avatars: FC = () => {
  const { avatars: text } = useText(peopleText);

  return (
    <>
      <View style={styles.row}>
        <Avatar name={text.ines} size="large" />
        <Avatar name={text.farah} variant="accent" status="online" />
        <Avatar name={text.layla} status="away" />
        <Avatar name={text.mia} variant="primary" size="small" />
      </View>
      <AvatarGroup
        people={[
          { name: text.ines },
          { name: text.farah, variant: 'accent' },
          { name: text.yuki, variant: 'primary' },
          { name: text.omar },
          { name: text.ana },
          { name: text.kofi },
        ]}
      />
    </>
  );
};

const Vet: FC = () => {
  const { contact: text } = useText(peopleText);
  const showToast = useToast();

  return (
    <ContactCard
      person={{ name: text.name, variant: 'primary' }}
      detail={text.job}
      actions={[
        { icon: 'phone', label: text.call, onPress: () => showToast(text.calls) },
        { icon: 'chat', label: text.message, onPress: () => showToast(text.opensChat) },
        { icon: 'map', label: text.showOnMap, onPress: () => showToast(text.opensMap) },
      ]}
    >
      <ListItem
        title={text.phone}
        detail={text.phoneDetail}
        onPress={() => showToast(text.calls)}
      />
      <ListItem
        title={text.address}
        detail={text.addressDetail}
        onPress={() => showToast(text.opensMap)}
      />
    </ContactCard>
  );
};

const Stories: FC = () => {
  const { stories: text } = useText(peopleText);
  const showToast = useToast();
  const [seen, setSeen] = useState<Readonly<Record<string, number>>>({ tariq: 2, lucia: 2 });

  return (
    <StoryRow
      people={STORIES.map(({ id, count }) => ({
        id,
        name: text.names[id],
        count,
        seen: Math.min(count, seen[id] ?? 0),
      }))}
      add={{ label: text.add, onPress: () => showToast(text.opensCamera) }}
      onPress={(id) => setSeen({ ...seen, [id]: (seen[id] ?? 0) + 1 })}
    />
  );
};

const ShopChat: FC = () => {
  const { chat: text, me } = useText(peopleText);
  const shop = { id: 'shop', name: text.shop };

  return (
    <Chat
      me="buyer"
      today={TODAY}
      messages={[
        { id: 'jug', author: shop, day: TODAY, text: text.jug },
        { id: 'dots', author: shop, day: TODAY, text: text.dots },
        {
          id: 'last',
          author: { id: 'buyer', name: me },
          day: TODAY,
          text: text.last,
          state: 'sent',
        },
      ]}
    />
  );
};

const TeamChat: FC = () => {
  const { team: text, me } = useText(peopleText);
  const authors = {
    me: { id: 'me', name: me },
    nour: { id: 'nour', name: text.nour, variant: 'accent' },
    coach: { id: 'coach', name: text.coach, variant: 'primary' },
  } as const;

  return (
    <Chat
      group
      me="me"
      today={TODAY}
      unreadFrom="yes"
      messages={TEAM_CHAT.map(({ id, from, day }) => ({
        id,
        author: authors[from],
        day,
        text: text.messages[id],
      }))}
    />
  );
};

const MessageStates: FC = () => {
  const { states: text } = useText(peopleText);
  const [isSent, setIsSent] = useState<boolean>(false);

  return (
    <View style={styles.messages}>
      <Message mine state="read" readAt={text.readAt}>
        {text.read}
      </Message>
      <Message mine state="sent">
        {text.sent}
      </Message>
      <Message mine state="sending">
        {text.sending}
      </Message>
      <Message mine state={isSent ? 'sent' : 'failed'} onRetry={() => setIsSent(true)}>
        {text.failed}
      </Message>
    </View>
  );
};

const Ladder: FC = () => {
  const { ladder: text } = useText(peopleText);
  const [mine, setMine] = useState<readonly string[]>(['laugh']);

  return (
    <Message
      mine
      replyTo={{ author: text.askedBy, text: text.question }}
      reactions={REACTIONS.map(({ id, icon, others }) => {
        const isMine = mine.includes(id);
        return {
          id,
          icon,
          label: text.reactions[id],
          count: others + (isMine ? 1 : 0),
          mine: isMine,
        };
      })}
      onReact={(id) =>
        setMine(mine.includes(id) ? mine.filter((other) => other !== id) : [...mine, id])
      }
    >
      {text.answer}
    </Message>
  );
};

const BoatPoll: FC = () => {
  const { poll: text } = useText(peopleText);
  const [vote, setVote] = useState<PaintDay | undefined>('early');
  const votes = (day: PaintDay, others: number): number => others + (vote === day ? 1 : 0);

  return (
    <ChatPoll
      question={text.question}
      note={text.note}
      value={vote}
      onChange={setVote}
      options={[
        { value: 'early', label: text.early, votes: votes('early', 4) },
        { value: 'lunch', label: text.lunch, votes: votes('lunch', 2) },
        { value: 'sunday', label: text.sunday, votes: votes('sunday', 3) },
      ]}
    />
  );
};

const Comments: FC = () => {
  const { comments: text, me } = useText(peopleText);
  const [comments, setComments] = useState<readonly ThreadComment[]>([
    {
      id: 'bracket',
      author: text.ngozi,
      ...text.bracket,
      replies: [
        {
          id: 'winters',
          author: text.pavel,
          ...text.winters,
          replies: [{ id: 'sold', author: text.ngozi, ...text.sold }],
        },
      ],
    },
  ]);

  return (
    <CommentThread
      comments={comments}
      onReply={(id, reply) =>
        setComments(
          withReply(comments, id, {
            id: `${id}-${reply}`,
            author: me,
            when: text.now,
            text: reply,
          }),
        )
      }
    />
  );
};

const Notifications: FC = () => {
  const { notifications: text } = useText(peopleText);
  const [unread, setUnread] = useState<readonly string[]>(['seeds', 'cold']);

  return (
    <NotificationList
      title={text.title}
      items={NOTIFICATIONS.map(({ id, icon }) => ({
        id,
        icon,
        ...text.items[id],
        unread: unread.includes(id),
      }))}
      onPress={(id) => setUnread(unread.filter((other) => other !== id))}
      onReadAll={() => setUnread([])}
    />
  );
};

const PeopleScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(peopleText);
  const language = useLanguage();
  const showToast = useToast();

  return (
    <Page title={pages.people}>
      <Section title={text.avatars.title}>
        <Avatars />
      </Section>
      <Section title={text.contact.title}>
        <Vet />
      </Section>
      <Section title={text.stories.title}>
        <Stories />
      </Section>
      <Section title={text.chat.title}>
        <ShopChat />
      </Section>
      <Section title={text.team.title}>
        <TeamChat />
      </Section>
      <Section title={text.states.title}>
        <MessageStates />
      </Section>
      <Section title={text.ladder.title}>
        <Ladder />
      </Section>
      <Section title={text.poll.title}>
        <BoatPoll />
      </Section>
      <Section title={text.link.title}>
        <LinkPreview
          url="https://coast-paper.example/harbour"
          title={text.link.headline}
          detail={text.link.detail}
          picture={<Town />}
          onPress={() => showToast(text.link.opens)}
        />
      </Section>
      <Section title={text.comments.title}>
        <Comments key={language} />
      </Section>
      <Section title={text.review.title}>
        <Review
          author={{ name: text.review.author, variant: 'accent' }}
          stars={5}
          when={text.review.when}
        >
          {text.review.text}
        </Review>
      </Section>
      <Section title={text.notifications.section}>
        <Notifications />
      </Section>
      <Section title={text.leaderboard.title}>
        <Leaderboard
          me="me"
          players={PLAYERS.map((player) => ({
            ...player,
            name: text.leaderboard.players[player.id],
          }))}
        />
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  messages: { gap: 12 },
});

export { PeopleScreen as default };
