import { useState, type FC } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Circle, Path } from 'react-native-svg';

import {
  Avatar,
  Button,
  Checkbox,
  Group,
  Header,
  IconButton,
  LargeHeader,
  ListItem,
  Menu,
  ProfileHeader,
  ScrollView,
  SearchHeader,
  Segments,
  SelectionHeader,
  Text,
  useTheme,
  useToast,
} from '@everykit/ui';

import { Drawing, Frame, Page, Section } from '@/components';
import { headersText, homeText, useFormats, useLanguage, useText, type Vehicle } from '@/i18n';

type Scope = 'all' | Vehicle;
type When = 'next' | 'past';

type RecordingId = 'choir' | 'grandad' | 'rain';

const JOURNEYS = {
  next: [
    { by: 'ferry', date: '2027-01-02' },
    { by: 'train', date: '2027-01-05' },
  ],
  past: [
    { by: 'plane', date: '2026-12-19' },
    { by: 'bus', date: '2026-12-22' },
  ],
} as const;

const RECORDINGS: readonly RecordingId[] = ['choir', 'grandad', 'rain'];

const Bakery: FC = () => {
  const { bakery: text } = useText(headersText);
  const { price: writePrice } = useFormats();
  const showToast = useToast();
  const [offset, setOffset] = useState<number>(0);
  const [titleHeight, setTitleHeight] = useState<number>(60);

  return (
    <Frame style={styles.bakery}>
      <Header
        {...(offset > titleHeight && { title: text.title })}
        raised={offset > 4}
        onBack={() => showToast(text.back)}
        actions={[{ icon: 'search', label: text.search, onPress: () => showToast(text.search) }]}
      />
      <ScrollView
        nestedScrollEnabled
        tabIndex={0}
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) => setOffset(nativeEvent.contentOffset.y)}
        contentContainerStyle={styles.bread}
      >
        <View
          onLayout={({ nativeEvent }: LayoutChangeEvent) =>
            setTitleHeight(nativeEvent.layout.height)
          }
        >
          <Text variant="display">{text.title}</Text>
        </View>
        <Group>
          {text.bread.map(({ name, price }) => (
            <ListItem
              key={name}
              title={name}
              trailing={<Text>{writePrice(price, text.currency)}</Text>}
            />
          ))}
        </Group>
      </ScrollView>
    </Frame>
  );
};

const Journeys: FC = () => {
  const { journeys: text } = useText(headersText);
  const { day } = useFormats();
  const showToast = useToast();
  const [when, setWhen] = useState<When>('next');

  return (
    <Frame style={styles.padded}>
      <LargeHeader
        title={text.title}
        trailing={
          <IconButton
            icon="plus"
            label={text.add}
            variant="primary"
            onPress={() => showToast(text.adding)}
          />
        }
      >
        <Segments
          label={text.which}
          value={when}
          onChange={setWhen}
          options={[
            { value: 'next', label: text.next },
            { value: 'past', label: text.past },
          ]}
        />
      </LargeHeader>
      <Group>
        {JOURNEYS[when].map(({ by, date }) => (
          <ListItem key={by} icon={by} title={text[by].title} detail={text[by].detail(day(date))} />
        ))}
      </Group>
    </Frame>
  );
};

const StopSearch: FC = () => {
  const { search: text } = useText(headersText);
  const showToast = useToast();
  const [query, setQuery] = useState<string>(text.query);
  const [scope, setScope] = useState<Scope>('all');
  const typed = query.trim().toLowerCase();
  const found = text.stops
    .filter(
      ({ name, by }) => (scope === 'all' || by === scope) && name.toLowerCase().startsWith(typed),
    )
    .slice(0, 4);

  return (
    <Frame style={styles.padded}>
      <SearchHeader
        label={text.label}
        value={query}
        onChange={setQuery}
        onBack={() => showToast(text.back)}
        scope={scope}
        onScopeChange={setScope}
        scopes={[
          { value: 'all', label: text.all },
          { value: 'train', label: text.trains, icon: 'train' },
          { value: 'ferry', label: text.ferries, icon: 'ferry' },
        ]}
      />
      <Group aria-live="polite">
        {found.length === 0 && <ListItem title={text.nothing} />}
        {found.map(({ name, by }) => (
          <ListItem key={name} icon={by} title={name} onPress={() => showToast(name)} />
        ))}
      </Group>
    </Frame>
  );
};

const Recordings: FC = () => {
  const { recordings: text } = useText(headersText);
  const showToast = useToast();
  const [kept, setKept] = useState<readonly RecordingId[]>(RECORDINGS);
  const [selected, setSelected] = useState<readonly RecordingId[]>(['choir']);

  const remove = (): void => {
    setKept(kept.filter((name) => !selected.includes(name)));
    setSelected([]);
    showToast(text.removed, { action: text.undo, onAction: () => setKept(RECORDINGS) });
  };

  return (
    <View>
      <SelectionHeader
        title={text.title}
        count={selected.length}
        onClear={() => setSelected([])}
        onSelectAll={() => setSelected(kept)}
        actions={[{ icon: 'trash', label: text.remove, onPress: remove }]}
      />
      <View style={styles.recordings}>
        {kept.map((name) => (
          <Checkbox
            key={name}
            checked={selected.includes(name)}
            onChange={(isChecked) =>
              setSelected(
                isChecked ? [...selected, name] : selected.filter((other) => other !== name),
              )
            }
          >
            {text.names[name]}
          </Checkbox>
        ))}
      </View>
    </View>
  );
};

const Dusk: FC = () => {
  const { colors } = useTheme();

  return (
    <Drawing width={393} height={132} background={colors.tint}>
      <Circle cx={292} cy={58} r={25} fill={colors.accent} />
      <Path
        fill={colors.line}
        d="m-803 96 103-30 90 24 130-46 120 40 110-32 110 40 140 4 70-38 52 30 74-54 88 58 52-24 57 30 90-40 110 36 130-52 120 48 154-34 200 40v36H-803z"
      />
      <Path
        fill={colors.primary}
        d="m-803 118 123-22 160 26 170-30 180 28 170-2 98-28 86 24 92-20 117 26 130-26 150 24 170-28 160 26 194 0v16H-803z"
      />
    </Drawing>
  );
};

const Walker: FC = () => {
  const { walker: text } = useText(headersText);
  const showToast = useToast();
  const [isFollowing, setIsFollowing] = useState<boolean>(false);

  return (
    <ProfileHeader
      name={text.name}
      about={text.about}
      cover={<Dusk />}
      actions={
        <Group direction="row">
          <Button
            variant={isFollowing ? 'secondary' : 'primary'}
            onPress={() => setIsFollowing(!isFollowing)}
            style={styles.share}
          >
            {isFollowing ? text.following : text.follow}
          </Button>
          <Button
            variant="secondary"
            onPress={() => showToast(text.messageOpened)}
            style={styles.share}
          >
            {text.message}
          </Button>
          <Menu
            label={text.more}
            items={[
              { label: text.share, icon: 'share', onPress: () => showToast(text.shared) },
              { label: text.mute, icon: 'volume', onPress: () => showToast(text.muted) },
              {
                label: text.block,
                icon: 'user',
                danger: true,
                onPress: () => showToast(text.blocked),
              },
            ]}
          >
            {(trigger) => <IconButton {...trigger} icon="more" label={text.more} />}
          </Menu>
        </Group>
      }
      counts={[
        { value: text.walkCount, label: text.walks, onPress: () => showToast(text.walksOpened) },
        {
          value: text.followerCount(isFollowing),
          label: text.followers,
          onPress: () => showToast(text.followersOpened),
        },
        {
          value: text.followsCount,
          label: text.follows,
          onPress: () => showToast(text.followsOpened),
        },
      ]}
    />
  );
};

const HeadersScreen: FC = () => {
  const text = useText(headersText);
  const { pages } = useText(homeText);
  const language = useLanguage();
  const showToast = useToast();

  return (
    <Page title={pages.headers}>
      <Section title={text.plain.title}>
        <Frame>
          <Header
            title={text.plain.order}
            onBack={() => showToast(text.plain.backToOrders)}
            actions={[
              { icon: 'more', label: text.plain.more, onPress: () => showToast(text.plain.more) },
            ]}
          />
        </Frame>
        <Frame>
          <Header
            title={text.plain.album}
            onBack={() => showToast(text.plain.backToAlbum)}
            actions={[
              {
                icon: 'share',
                label: text.plain.share,
                onPress: () => showToast(text.plain.shared),
              },
              { icon: 'heart', label: text.plain.like, onPress: () => showToast(text.plain.liked) },
            ]}
          />
        </Frame>
      </Section>
      <Section title={text.large.title}>
        <Frame style={styles.padded}>
          <LargeHeader title={text.large.orders} trailing={<Avatar name={text.large.customer} />} />
        </Frame>
        <Journeys />
      </Section>
      <Section title={text.bakery.section}>
        <Bakery />
      </Section>
      <Section title={text.search.title}>
        <StopSearch key={language} />
      </Section>
      <Section title={text.recordings.section}>
        <Recordings />
      </Section>
      <Section title={text.walker.title}>
        <Walker />
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  padded: { paddingHorizontal: 16, paddingTop: 6, paddingBottom: 16 },
  bakery: { height: 320 },
  bread: { gap: 16, paddingHorizontal: 16, paddingBottom: 16 },
  recordings: { gap: 6, paddingHorizontal: 14, paddingTop: 8 },
  share: { flexGrow: 1, flexShrink: 1, flexBasis: 0, paddingHorizontal: 8 },
});

export { HeadersScreen as default };
