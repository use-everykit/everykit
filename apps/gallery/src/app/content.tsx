import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Avatar,
  Badge,
  BadgeShelf,
  Button,
  Card,
  Checklist,
  FoldOut,
  Group,
  ListItem,
  Notice,
  PhotoGrid,
  PlaceCard,
  PlanCard,
  PlanCompare,
  Product,
  ProgressBar,
  StampCard,
  Stats,
  Streak,
  SwipeRow,
  Tag,
  Text,
  Timeline,
  useToast,
} from '@everykit/ui';

import { Page, Pot, Section, StreetMap } from '@/components';
import { contentText, homeText, useFormats, useText } from '@/i18n';

type Plan = 'solo' | 'duo' | 'crew';

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

const STREAK_DAYS: number = 5;

const PHOTOS = [
  { id: 'vase', picture: <Pot name="vase" background="accent" /> },
  { id: 'cup', picture: <Pot name="cup" /> },
  { id: 'bowl', picture: <Pot name="bowl" background="primary" /> },
  { id: 'jug', picture: <Pot name="jug" /> },
  { id: 'plate', picture: <Pot name="cup" /> },
] as const;

const BADGES = [
  { value: 'light', icon: 'sunrise', earnedOn: '2026-10-03' },
  { value: 'summits', icon: 'mountain', earnedOn: '2026-11-18' },
  { value: 'socks', icon: 'rain', earnedOn: '2026-12-02' },
  { value: 'owl', icon: 'moon', earnedOn: '2026-12-21' },
  { value: 'friend', icon: 'footprints', earnedOn: undefined },
  { value: 'coast', icon: 'route', earnedOn: undefined },
] as const;

type Walk = (typeof BADGES)[number]['value'];

const Conversations: FC = () => {
  const { lists: text } = useText(contentText);
  const showToast = useToast();

  return (
    <Group>
      <ListItem
        leading={<Avatar name={text.ana.name} />}
        title={text.ana.name}
        detail={text.ana.message}
        trailing={<Badge count={3} label={text.unread} />}
      />
      <ListItem
        leading={<Avatar name={text.omar.name} />}
        title={text.omar.name}
        detail={text.omar.message}
        onPress={() => showToast(text.omar.opens)}
      />
      <ListItem
        icon="truck"
        title={text.order}
        detail={text.orderDetail}
        trailing={<Tag tone="good">{text.paid}</Tag>}
      />
    </Group>
  );
};

const SwipeList: FC = () => {
  const { swipe: text } = useText(contentText);
  const showToast = useToast();
  const [open, setOpen] = useState<string | undefined>('ramen');
  const [saved, setSaved] = useState<boolean>(false);
  const [isPlateThere, setIsPlateThere] = useState<boolean>(true);
  const openOnly =
    (row: string) =>
    (isOpen: boolean): void =>
      setOpen(isOpen ? row : undefined);

  return (
    <Group>
      <SwipeRow
        label={text.bowl}
        open={open === 'ramen'}
        onOpenChange={openOnly('ramen')}
        actions={[
          {
            label: saved ? text.saved : text.save,
            icon: saved ? 'check' : 'heart',
            onPress: () => setSaved(!saved),
          },
          {
            label: text.remove,
            icon: 'trash',
            variant: 'danger',
            onPress: () => showToast(text.bowlStays),
          },
        ]}
      >
        <ListItem title={text.bowl} detail={text.bowlDetail} />
      </SwipeRow>
      {isPlateThere && (
        <SwipeRow
          label={text.plate}
          open={open === 'plate'}
          onOpenChange={openOnly('plate')}
          actions={[
            {
              label: text.remove,
              icon: 'trash',
              variant: 'danger',
              onPress: (): void => {
                setIsPlateThere(false);
                setOpen(undefined);
                showToast(text.plateRemoved, {
                  action: text.undo,
                  onAction: () => setIsPlateThere(true),
                });
              },
            },
          ]}
        >
          <ListItem title={text.plate} detail={text.plateDetail} />
        </SwipeRow>
      )}
    </Group>
  );
};

const KilnDay: FC = () => {
  const { kiln: text } = useText(contentText);

  return (
    <Card>
      <Text variant="title">{text.title}</Text>
      <Text>{text.text}</Text>
      <ProgressBar label={text.used} value={0.65} />
      <Text variant="small" color="muted">
        {text.taken}
      </Text>
      <Button size="small" style={styles.start}>
        {text.book}
      </Button>
    </Card>
  );
};

const Shop: FC = () => {
  const { products: text } = useText(contentText);
  const showToast = useToast();

  return (
    <View style={styles.shop}>
      <Product
        name={text.jug}
        price={39}
        currency={text.currency}
        picture={<Pot name="jug" background="accent" />}
        onPress={() => showToast(text.opensJug)}
      />
      <Product
        name={text.bowl}
        price={32}
        was={40}
        currency={text.currency}
        picture={<Pot name="bowl" />}
        onPress={() => showToast(text.opensBowl)}
      />
    </View>
  );
};

const Questions: FC = () => {
  const { questions: text } = useText(contentText);
  const [open, setOpen] = useState<readonly string[]>(['oven']);

  return (
    <FoldOut
      value={open}
      onChange={setOpen}
      items={[
        { value: 'oven', ...text.oven },
        { value: 'broken', ...text.broken },
        { value: 'dishwasher', ...text.dishwasher },
      ]}
    />
  );
};

const Tart: FC = () => {
  const { tart: text } = useText(contentText);
  const showToast = useToast();
  const [done, setDone] = useState<readonly string[]>(['rub']);
  const timer = (minutes: number): { label: string; icon: 'stopwatch'; onPress: () => void } => ({
    label: text.minutes(minutes),
    icon: 'stopwatch',
    onPress: () => showToast(text.timerSet(minutes)),
  });

  return (
    <Checklist
      label={text.name}
      value={done}
      onChange={setDone}
      items={[
        { value: 'rub', label: text.steps.rub },
        { value: 'rest', label: text.steps.rest, action: timer(30) },
        { value: 'roll', label: text.steps.roll, action: timer(12) },
        { value: 'fill', label: text.steps.fill, action: timer(25) },
      ]}
    />
  );
};

const Studio: FC = () => {
  const { studio: text } = useText(contentText);
  const [isOnStudio, setIsOnStudio] = useState<boolean>(false);

  return (
    <PlanCard
      name={text.name}
      price={text.price}
      currency={text.currency}
      period={text.period}
      includes={text.includes}
      action={isOnStudio ? text.chosen : text.choose}
      disabled={isOnStudio}
      onChoose={() => setIsOnStudio(true)}
    />
  );
};

const Plans: FC = () => {
  const { plans: text } = useText(contentText);
  const { solo, duo, crew } = text;
  const [plan, setPlan] = useState<Plan>('duo');

  return (
    <PlanCompare
      label={text.label}
      value={plan}
      onChange={setPlan}
      plans={[
        { value: 'solo', name: solo.name, price: solo.price },
        { value: 'duo', name: duo.name, price: duo.price },
        { value: 'crew', name: crew.name, price: crew.price },
      ]}
      features={[
        {
          label: text.sharedLists,
          plans: { solo: solo.lists, duo: duo.lists, crew: crew.lists },
        },
        { label: text.photosOnTask, plans: { solo: false, duo: true, crew: true } },
        { label: text.undoFor, plans: { solo: solo.undo, duo: duo.undo, crew: crew.undo } },
        { label: text.someoneToPhone, plans: { solo: false, duo: false, crew: true } },
      ]}
    />
  );
};

const Walks: FC = () => {
  const { badges: text } = useText(contentText);
  const { day } = useFormats();
  const [badge, setBadge] = useState<Walk>('summits');

  return (
    <BadgeShelf
      label={text.label}
      value={badge}
      onChange={setBadge}
      badges={BADGES.map(({ value, icon, earnedOn }) => {
        const { label, detail } = text[value];
        return {
          value,
          icon,
          label,
          earned: earnedOn !== undefined,
          detail: earnedOn === undefined ? detail : text.earned(detail, day(earnedOn)),
        };
      })}
    />
  );
};

const ContentScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(contentText);
  const showToast = useToast();

  return (
    <Page title={pages.content}>
      <Section title={text.lists.title}>
        <Conversations />
      </Section>
      <Section title={text.swipe.title}>
        <SwipeList />
      </Section>
      <Section title={text.kiln.section}>
        <KilnDay />
      </Section>
      <Section title={text.products.title}>
        <Shop />
      </Section>
      <Section title={text.photos.title}>
        <PhotoGrid
          onPressPhoto={(id) => {
            const photo = PHOTOS.find((item) => item.id === id);
            if (photo) showToast(text.photos[photo.id].opens);
          }}
          photos={PHOTOS.map(({ id, picture }) => ({
            id,
            picture,
            label: text.photos[id].label,
          }))}
        />
      </Section>
      <Section title={text.questions.title}>
        <Questions />
      </Section>
      <Section title={text.timeline.title}>
        <Timeline
          current="kiln"
          steps={[
            { id: 'ordered', ...text.timeline.ordered },
            { id: 'kiln', ...text.timeline.kiln },
            { id: 'door', ...text.timeline.door },
          ]}
        />
      </Section>
      <Section title={text.checklist}>
        <Tart />
      </Section>
      <Section title={text.studio.section}>
        <Studio />
      </Section>
      <Section title={text.plans.title}>
        <Plans />
      </Section>
      <Section title={text.stats.title}>
        <Stats
          items={[
            { value: text.stats.pots, label: text.stats.sold },
            { value: text.stats.stars, label: text.stats.ratings },
          ]}
        />
      </Section>
      <Section title={text.streak.section}>
        <Streak
          count={12}
          title={text.streak.title}
          week={WEEKDAYS.map((day, index) => ({
            label: text.streak.days[day],
            done: index < STREAK_DAYS,
          }))}
          note={{ icon: 'snow', text: text.streak.note }}
        />
      </Section>
      <Section title={text.badges.title}>
        <Walks />
      </Section>
      <Section title={text.stamps.section}>
        <StampCard title={text.stamps.title} detail={text.stamps.detail} icon="bread" stamps={6} />
      </Section>
      <Section title={text.place.section}>
        <PlaceCard
          name={text.place.name}
          detail={text.place.detail}
          map={<StreetMap />}
          onDirections={() => showToast(text.place.opens)}
        />
      </Section>
      <Section title={text.notices.title}>
        <Group>
          <Notice tone="good" icon="check">
            {text.notices.good}
          </Notice>
          <Notice tone="warn" icon="clock">
            {text.notices.warn}
          </Notice>
          <Notice tone="bad" icon="warn">
            {text.notices.bad}
          </Notice>
          <Notice tone="note" icon="info">
            {text.notices.note}
          </Notice>
        </Group>
      </Section>
      <Section title={text.tags.title}>
        <View style={styles.row}>
          <Tag>{text.tags.draft}</Tag>
          <Tag tone="good" icon="check">
            {text.tags.paid}
          </Tag>
          <Tag tone="warn">{text.tags.lowStock}</Tag>
          <Tag tone="bad">{text.tags.late}</Tag>
          <Tag tone="note">{text.tags.fresh}</Tag>
        </View>
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  shop: { flexDirection: 'row', gap: 12 },
  start: { alignSelf: 'flex-start' },
});

export { ContentScreen as default };
