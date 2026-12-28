import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';
import { Circle, Path } from 'react-native-svg';

import {
  AccountSwitcher,
  Avatar,
  Breadcrumb,
  Button,
  Card,
  Group,
  IconButton,
  IndexedList,
  KeyboardBar,
  ListItem,
  PageDots,
  Pager,
  Sheet,
  SideMenu,
  Steps,
  TabBar,
  Tabs,
  Text,
  TextField,
  useTheme,
  useToast,
  WelcomeSlides,
} from '@everykit/ui';

import { Drawing, Frame, Page, Section } from '@/components';
import { homeText, navigationText, useFormats, useLanguage, useText } from '@/i18n';

type ShopTab = 'shop' | 'find' | 'basket' | 'you';
type RunTab = 'week' | 'routes' | 'club' | 'you';
type RadioTab = 'listen' | 'find' | 'saved';
type ClubTab = 'fixtures' | 'table' | 'squad' | 'tickets';
type PotTab = 'details' | 'size' | 'returns';
type MenuPage = 'shop' | 'orders' | 'settings';
type AccountId = 'amara' | 'clinic';

type FolderName = keyof (typeof navigationText)['en']['photos']['folders'];

interface Folder {
  readonly name: FolderName;
  readonly folders?: readonly Folder[];
}

const PHOTOS: Folder = {
  name: 'photos',
  folders: [
    {
      name: 'family',
      folders: [
        { name: 'holiday', folders: [{ name: 'island' }, { name: 'rain' }] },
        { name: 'birthday' },
      ],
    },
    { name: 'house', folders: [{ name: 'boiler' }, { name: 'garden' }] },
  ],
};

/** Where the sun stands on each welcome slide. */
const SUNS: readonly number[] = [76, 180, 292];

const foldersIn = (path: readonly FolderName[]): readonly Folder[] =>
  path.reduce<readonly Folder[]>(
    (folders, name) => folders.find((folder) => folder.name === name)?.folders ?? [],
    [PHOTOS],
  );

const ShopTabs: FC = () => {
  const { shop: text } = useText(navigationText);
  const [tab, setTab] = useState<ShopTab>('shop');

  return (
    <TabBar
      label={text.label}
      value={tab}
      onChange={setTab}
      options={[
        { value: 'shop', label: text.tabs.shop, icon: 'home' },
        { value: 'find', label: text.tabs.find, icon: 'search' },
        { value: 'basket', label: text.tabs.basket, icon: 'bag', badge: 2 },
        { value: 'you', label: text.tabs.you, icon: 'user' },
      ]}
    />
  );
};

const RunTabs: FC = () => {
  const { running: text } = useText(navigationText);
  const showToast = useToast();
  const [tab, setTab] = useState<RunTab>('week');

  return (
    <TabBar
      label={text.label}
      value={tab}
      onChange={setTab}
      options={[
        { value: 'week', label: text.tabs.week, icon: 'calendar' },
        { value: 'routes', label: text.tabs.routes, icon: 'map' },
        { value: 'club', label: text.tabs.club, icon: 'users', badge: 3 },
        { value: 'you', label: text.tabs.you, icon: 'user' },
      ]}
      action={{
        icon: 'plus',
        label: text.add,
        items: [
          { label: text.start, icon: 'route', onPress: () => showToast(text.started) },
          {
            label: text.byHand,
            icon: 'edit',
            onPress: () => showToast(text.byHandOpened),
          },
          { label: text.route, icon: 'pin', onPress: () => showToast(text.routeOpened) },
        ],
      }}
    />
  );
};

const RadioTabs: FC = () => {
  const { radio: text } = useText(navigationText);
  const { colors } = useTheme();
  const [tab, setTab] = useState<RadioTab>('listen');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  return (
    <TabBar
      label={text.label}
      value={tab}
      onChange={setTab}
      above={
        <Card style={[styles.playing, { backgroundColor: colors.tint }]}>
          <View style={styles.programme}>
            <Text weight="semibold" color="onTint">
              {text.programme}
            </Text>
            <Text variant="small" color="onTint">
              {isPlaying ? text.live : text.paused}
            </Text>
          </View>
          <IconButton
            icon={isPlaying ? 'pause' : 'play'}
            label={isPlaying ? text.pause : text.play}
            variant="primary"
            onPress={() => setIsPlaying(!isPlaying)}
          />
        </Card>
      }
      options={[
        { value: 'listen', label: text.tabs.listen, icon: 'headphones' },
        { value: 'find', label: text.tabs.find, icon: 'search' },
        { value: 'saved', label: text.tabs.saved, icon: 'bookmark' },
      ]}
    />
  );
};

const ClubTabs: FC = () => {
  const { club: text } = useText(navigationText);
  const { day } = useFormats();
  const [tab, setTab] = useState<ClubTab>('fixtures');
  const tabs = text.tabs(day('2027-01-10'), day('2027-03-01', { month: 'long' }));
  const { title, lines } = tabs[tab];

  return (
    <Frame style={styles.club}>
      <TabBar
        placement="side"
        label={text.label}
        value={tab}
        onChange={setTab}
        options={[
          { value: 'fixtures', label: tabs.fixtures.title, icon: 'calendar' },
          { value: 'table', label: tabs.table.title, icon: 'trophy' },
          { value: 'squad', label: tabs.squad.title, icon: 'users' },
          { value: 'tickets', label: tabs.tickets.title, icon: 'ticket', badge: 1 },
        ]}
      />
      <View style={styles.clubPage}>
        <Text variant="title">{title}</Text>
        {lines.map((line) => (
          <Text key={line}>{line}</Text>
        ))}
      </View>
    </Frame>
  );
};

const PotTabs: FC = () => {
  const { mug: text } = useText(navigationText);
  const [tab, setTab] = useState<PotTab>('details');

  return (
    <Tabs
      label={text.label}
      value={tab}
      onChange={setTab}
      options={[
        { value: 'details', label: text.tabs.details },
        { value: 'size', label: text.tabs.size },
        { value: 'returns', label: text.tabs.returns },
      ]}
    >
      <Text>{text.about[tab]}</Text>
    </Tabs>
  );
};

const Folders: FC = () => {
  const { photos: text } = useText(navigationText);
  const showToast = useToast();
  const [path, setPath] = useState<readonly FolderName[]>(['photos', 'family', 'holiday']);

  return (
    <View style={styles.stack}>
      <Breadcrumb
        label={text.label}
        path={path.map((name) => text.folders[name])}
        onPress={(index) => setPath(path.slice(0, index + 1))}
      />
      <Group>
        {foldersIn(path).map(({ name, folders }) => (
          <ListItem
            key={name}
            icon={folders === undefined ? 'images' : 'folder'}
            title={text.folders[name]}
            onPress={() =>
              folders === undefined ? showToast(text.folders[name]) : setPath([...path, name])
            }
          />
        ))}
      </Group>
    </View>
  );
};

const Checkout: FC = () => {
  const { checkout: text } = useText(navigationText);
  const [step, setStep] = useState<number>(2);

  return (
    <View style={styles.stack}>
      <Steps count={text.steps.length} current={step} label={text.steps[step - 1] ?? ''} />
      <Group direction="row" equal>
        <Button variant="secondary" disabled={step === 1} onPress={() => setStep(step - 1)}>
          {text.back}
        </Button>
        <Button disabled={step === text.steps.length} onPress={() => setStep(step + 1)}>
          {text.next}
        </Button>
      </Group>
    </View>
  );
};

const PotteryMenu: FC = () => {
  const { menu: text } = useText(navigationText);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [page, setPage] = useState<MenuPage>('shop');

  return (
    <>
      <Button variant="secondary" icon="list" onPress={() => setIsOpen(true)}>
        {text.open}
      </Button>
      <SideMenu
        label={text.label}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        value={page}
        onChange={setPage}
        header={
          <View style={styles.stack}>
            <Avatar name={text.name} />
            <View>
              <Text variant="heading">{text.name}</Text>
              <Text color="muted">{text.email}</Text>
            </View>
          </View>
        }
        options={[
          { value: 'shop', label: text.pages.shop, icon: 'home' },
          { value: 'orders', label: text.pages.orders, icon: 'bag', badge: 2 },
          { value: 'settings', label: text.pages.settings, icon: 'gear' },
        ]}
      />
    </>
  );
};

const Contacts: FC = () => {
  const { contacts: text } = useText(navigationText);
  const showToast = useToast();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <Button variant="secondary" icon="users" onPress={() => setIsOpen(true)}>
        {text.open}
      </Button>
      <Sheet open={isOpen} onClose={() => setIsOpen(false)} title={text.sheet} scrolls={false}>
        <IndexedList
          data={text.names}
          keyOf={(name) => name}
          nameOf={(name) => name}
          renderItem={(name) => (
            <ListItem
              title={name}
              leading={<Avatar name={name} size="small" />}
              trailing={null}
              onPress={() => {
                setIsOpen(false);
                showToast(text.calling(name));
              }}
            />
          )}
        />
      </Sheet>
    </>
  );
};

const Hills: FC<{ readonly sun: number }> = ({ sun }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.hills}>
      <Drawing width={360} height={190} background={colors.tint}>
        <Circle cx={sun} cy={62} r={26} fill={colors.accent} />
        <Path
          fill={colors.line}
          d="m-820 140 110-40 120 36 130-66 150 62 120-40 190 48 82-58 60 40 74-70 144 88 100-44 130 50 140-72 150 66 130-36 170 36v50H-820z"
        />
        <Path
          fill={colors.primary}
          d="m-820 168 180-34 200 30 210-26 230 30 110-36 96 30 154-42 130 34 170-30 180 36 160-20 180 20v50H-820z"
        />
      </Drawing>
    </View>
  );
};

const Welcome: FC = () => {
  const { welcome: text } = useText(navigationText);
  const showToast = useToast();

  return (
    <WelcomeSlides
      slides={SUNS.map((sun, index) => ({
        title: text.slides[index]?.title ?? '',
        text: text.slides[index]?.text ?? '',
        picture: <Hills sun={sun} />,
      }))}
      doneLabel={text.done}
      onDone={() => showToast(text.started)}
      onSkip={() => showToast(text.skipped)}
    />
  );
};

const Accounts: FC = () => {
  const { accounts: text } = useText(navigationText);
  const showToast = useToast();
  const [account, setAccount] = useState<AccountId>('amara');

  return (
    <AccountSwitcher
      label={text.label}
      value={account}
      onChange={setAccount}
      onAdd={() => showToast(text.add)}
      accounts={[
        { value: 'amara', ...text.own },
        { value: 'clinic', ...text.clinic },
      ]}
    />
  );
};

const AddressForm: FC = () => {
  const { address: text } = useText(navigationText);
  const showToast = useToast();
  const inputs = useRef<(TextInputInstance | null)[]>([]);
  const [values, setValues] = useState<readonly string[]>([text.street, '', '']);
  const [index, setIndex] = useState<number>(0);

  const finish = (): void => {
    inputs.current[index]?.blur();
    showToast(text.saved);
  };

  return (
    <View style={styles.stack}>
      {text.fields.map((name, at) => (
        <TextField
          key={name}
          ref={(input) => {
            inputs.current[at] = input;
          }}
          label={name}
          value={values[at] ?? ''}
          onChange={(typed) =>
            setValues(values.map((value, other) => (other === at ? typed : value)))
          }
          onFocus={() => setIndex(at)}
        />
      ))}
      <KeyboardBar
        fields={text.fields}
        index={index}
        onChange={(to) => inputs.current[to]?.focus()}
        onDone={finish}
      />
    </View>
  );
};

const NavigationScreen: FC = () => {
  const text = useText(navigationText);
  const { pages } = useText(homeText);
  const language = useLanguage();
  const [page, setPage] = useState<number>(4);
  const [photo, setPhoto] = useState<number>(2);

  return (
    <Page title={pages.navigation}>
      <Section title={text.shop.title}>
        <View style={styles.tabBar}>
          <ShopTabs />
        </View>
      </Section>
      <Section title={text.running.title}>
        <View style={styles.tabBar}>
          <RunTabs />
        </View>
      </Section>
      <Section title={text.radio.title}>
        <View style={styles.tabBar}>
          <RadioTabs />
        </View>
      </Section>
      <Section title={text.club.title}>
        <ClubTabs />
      </Section>
      <Section title={text.mug.title}>
        <PotTabs />
      </Section>
      <Section title={text.checkout.title}>
        <Checkout />
      </Section>
      <Section title={text.pages.title}>
        <Pager page={page} count={12} onChange={setPage} />
        <PageDots count={5} page={photo} />
        <Button variant="secondary" onPress={() => setPhoto((photo % 5) + 1)}>
          {text.pages.nextPhoto}
        </Button>
      </Section>
      <Section title={text.photos.title}>
        <Folders />
      </Section>
      <Section title={text.menu.title}>
        <PotteryMenu />
      </Section>
      <Section title={text.contacts.title}>
        <Contacts />
      </Section>
      <Section title={text.welcome.title}>
        <Welcome />
      </Section>
      <Section title={text.accounts.title}>
        <Accounts />
      </Section>
      <Section title={text.address.title}>
        <AddressForm key={language} />
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  stack: { gap: 12 },
  // Cancels the margin that TabBar keeps from the edge of a screen.
  tabBar: { marginHorizontal: -12 },
  playing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 18,
    paddingEnd: 8,
    paddingVertical: 8,
  },
  hills: { height: 190 },
  programme: { flex: 1 },
  club: { minHeight: 240, flexDirection: 'row' },
  clubPage: { flex: 1, gap: 8, padding: 18 },
});

export { NavigationScreen as default };
