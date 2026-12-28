import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import {
  AgeCheck,
  Button,
  Checkbox,
  Chips,
  DataChoices,
  FilterSection,
  FilterSheet,
  Group,
  IconButton,
  LightImage,
  ListItem,
  PlacePrompt,
  ScrollHeader,
  ScrollTitle,
  ScrollView,
  SignIn,
  Slider,
  Text,
  TextField,
  TextSizePicker,
  Tour,
  useHeaderScroll,
  useToast,
  useUnsavedChanges,
  type IconName,
} from '@everykit/ui';

import { Frame, Page, Section, StreetMap } from '@/components';
import { guidesText, homeText, useDigits, useFormats, useLanguage, useText } from '@/i18n';

type Method = 'email' | 'phone' | 'passkey' | 'other';
type Purpose = 'bookings' | 'crashes' | 'pages';
type Rooms = '1' | '2' | '3' | '4';

interface Flat {
  readonly rooms: Rooms;
  readonly rent: number;
  readonly takesPets: boolean;
}

const FLATS: readonly Flat[] = [
  { rooms: '1', rent: 850, takesPets: false },
  { rooms: '1', rent: 975, takesPets: true },
  { rooms: '2', rent: 1150, takesPets: true },
  { rooms: '2', rent: 1240, takesPets: false },
  { rooms: '2', rent: 1420, takesPets: true },
  { rooms: '3', rent: 1290, takesPets: false },
  { rooms: '3', rent: 1650, takesPets: true },
  { rooms: '4', rent: 1980, takesPets: true },
];

const ROOMS: readonly Rooms[] = ['1', '2', '3', '4'];
const HIGHEST_RENT: number = 2000;

const METHODS: readonly { readonly value: Method; readonly icon: IconName }[] = [
  { value: 'email', icon: 'mail' },
  { value: 'phone', icon: 'phone' },
  { value: 'passkey', icon: 'key' },
  { value: 'other', icon: 'globe' },
];

const PHOTOS = [
  { id: 1015, name: 'fjord', bytes: 337_000 },
  { id: 1039, name: 'waterfall', bytes: 405_000 },
  { id: 1036, name: 'camp', bytes: 243_000 },
] as const;

const PaperTour: FC = () => {
  const { tour: text } = useText(guidesText);
  const camera = useRef<HostInstance>(null);
  const words = useRef<HostInstance>(null);
  const send = useRef<HostInstance>(null);
  const [step, setStep] = useState<number | undefined>(undefined);
  const showToast = useToast();

  return (
    <>
      <View style={styles.tools}>
        <View ref={camera} collapsable={false}>
          <IconButton icon="camera" label={text.scan} onPress={() => showToast(text.scanning)} />
        </View>
        <View ref={words} collapsable={false}>
          <IconButton
            icon="text-size"
            label={text.words}
            onPress={() => showToast(text.wordCount)}
          />
        </View>
        <View ref={send} collapsable={false}>
          <IconButton icon="send" label={text.send} onPress={() => showToast(text.sent)} />
        </View>
      </View>
      <Button variant="secondary" onPress={() => setStep(0)}>
        {text.start}
      </Button>
      <Tour
        steps={[
          { target: camera, ...text.steps.scan },
          { target: words, ...text.steps.words },
          { target: send, ...text.steps.send },
        ]}
        step={step}
        onStepChange={setStep}
      />
    </>
  );
};

const Door: FC = () => {
  const { signIn: text } = useText(guidesText);
  const [busy, setBusy] = useState<Method | undefined>(undefined);

  return (
    <>
      <SignIn<Method>
        label={text.title}
        methods={METHODS.map((method) => ({ ...method, label: text.methods[method.value] }))}
        busy={busy}
        onPick={setBusy}
      />
      {busy !== undefined && (
        <Button variant="plain" size="small" onPress={() => setBusy(undefined)}>
          {text.stop}
        </Button>
      )}
    </>
  );
};

const JoinClub: FC = () => {
  const { age: text } = useText(guidesText);
  const showToast = useToast();

  return (
    <AgeCheck
      label={text.label}
      minAge={16}
      youngText={text.young}
      youngAction={text.askParent}
      hint={text.hint}
      onResult={(isOldEnough) => showToast(isOldEnough ? text.welcome : text.handOver)}
    />
  );
};

const Pharmacy: FC = () => {
  const { pharmacy: text } = useText(guidesText);
  const showToast = useToast();
  const [town, setTown] = useState<string>('');

  return (
    <PlacePrompt
      title={text.title}
      text={text.text}
      picture={<StreetMap />}
      value={town}
      onChange={setTown}
      onSubmit={() => showToast(text.looking(town.trim()))}
      onTurnOn={() => showToast(text.phoneAsks)}
    />
  );
};

const RestaurantData: FC = () => {
  const { data: text } = useText(guidesText);
  const showToast = useToast();
  const [kept, setKept] = useState<readonly Purpose[]>(['crashes']);

  return (
    <DataChoices<Purpose>
      title={text.title}
      text={text.text}
      parts={[
        {
          value: 'bookings',
          ...text.bookings,
          required: true,
        },
        { value: 'crashes', ...text.crashes },
        { value: 'pages', ...text.pages },
      ]}
      value={kept}
      onChange={setKept}
      onSave={() => showToast(text.saved)}
    />
  );
};

const ReadingSize: FC = () => {
  const { reading: text } = useText(guidesText);
  const [scale, setScale] = useState<number>(1.35);

  return (
    <TextSizePicker value={scale} onChange={setScale} systemScale={1.3} sample={text.sample} />
  );
};

const FlatSearch: FC = () => {
  const { flats: text } = useText(guidesText);
  const digits = useDigits();
  const showToast = useToast();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [rooms, setRooms] = useState<readonly Rooms[]>(['2', '3']);
  const [rent, setRent] = useState<number>(1300);
  const [hasPet, setHasPet] = useState<boolean>(false);

  const found = FLATS.filter(
    (flat) =>
      (rooms.length === 0 || rooms.includes(flat.rooms)) &&
      flat.rent <= rent &&
      (!hasPet || flat.takesPets),
  ).length;

  return (
    <>
      <Button variant="secondary" icon="sliders" onPress={() => setIsOpen(true)}>
        {text.title}
      </Button>
      <FilterSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={text.title}
        submitLabel={found === 0 ? text.none : text.show(found)}
        disabled={found === 0}
        onSubmit={() => {
          setIsOpen(false);
          showToast(text.shown(found));
        }}
        onClear={() => {
          setRooms([]);
          setRent(HIGHEST_RENT);
          setHasPet(false);
        }}
      >
        <FilterSection title={text.rooms}>
          <Chips<Rooms>
            label={text.rooms}
            options={ROOMS.map((value) => ({ value, label: digits(value) }))}
            value={rooms}
            onChange={setRooms}
          />
        </FilterSection>
        <Slider
          label={text.rent}
          value={rent}
          onChange={setRent}
          min={700}
          max={HIGHEST_RENT}
          step={50}
          format={text.monthly}
        />
        <Checkbox checked={hasPet} onChange={setHasPet}>
          {text.pets}
        </Checkbox>
      </FilterSheet>
    </>
  );
};

const BreadList: FC = () => {
  const { bakery: text } = useText(guidesText);
  const { price: writePrice } = useFormats();
  const showToast = useToast();
  const scroll = useHeaderScroll();

  return (
    <Frame style={styles.screen}>
      <ScrollHeader
        title={text.title}
        scroll={scroll}
        onBack={() => showToast(text.back)}
        actions={[{ icon: 'search', label: text.search, onPress: () => showToast(text.searching) }]}
      />
      <ScrollView
        {...scroll.listProps}
        nestedScrollEnabled
        role="region"
        aria-label={text.list}
        contentContainerStyle={styles.bread}
      >
        <ScrollTitle scroll={scroll}>{text.title}</ScrollTitle>
        <Group>
          {text.bread.map(({ name, price }) => (
            <ListItem
              key={name}
              title={name}
              trailing={<Text weight="semibold">{writePrice(price, text.currency)}</Text>}
            />
          ))}
        </Group>
      </ScrollView>
    </Frame>
  );
};

const TripPhotos: FC = () => {
  const { photos: text } = useText(guidesText);
  const [waits, setWaits] = useState<boolean>(true);

  return (
    <>
      <Group direction="row" equal>
        {PHOTOS.map(({ id, name, bytes }) => (
          <LightImage
            key={id}
            source={{ uri: `https://picsum.photos/id/${id}/1600/1200` }}
            label={text[name]}
            bytes={bytes}
            waits={waits}
          />
        ))}
      </Group>
      <LightImage source={{ uri: 'data:image/jpeg;base64,' }} label={text.tent} waits={false} />
      {waits && (
        <Button variant="secondary" onPress={() => setWaits(false)}>
          {text.load}
        </Button>
      )}
    </>
  );
};

const GuestList: FC = () => {
  const { booking: text } = useText(guidesText);
  const showToast = useToast();
  const [saved, setSaved] = useState<string>(text.note);
  const [note, setNote] = useState<string>(saved);
  const canLeave = useUnsavedChanges(note !== saved, {
    message: text.warning,
  });

  const leave = async (): Promise<void> => {
    if (!(await canLeave())) return;
    setNote(saved);
    showToast(text.left);
  };

  return (
    <>
      <TextField label={text.label} value={note} onChange={setNote} />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => void leave()}>
          {text.leave}
        </Button>
        <Button
          onPress={() => {
            setSaved(note);
            showToast(text.saved);
          }}
        >
          {text.save}
        </Button>
      </Group>
    </>
  );
};

const GuidesScreen: FC = () => {
  const text = useText(guidesText);
  const { pages } = useText(homeText);
  const language = useLanguage();

  return (
    <Page title={pages.guides}>
      <Section title={text.tour.title}>
        <PaperTour />
      </Section>
      <Section title={text.signIn.title}>
        <Door />
      </Section>
      <Section title={text.age.title}>
        <JoinClub />
      </Section>
      <Section title={text.pharmacy.section}>
        <Pharmacy />
      </Section>
      <Section title={text.data.section}>
        <RestaurantData />
      </Section>
      <Section title={text.reading.title}>
        <ReadingSize />
      </Section>
      <Section title={text.flats.section}>
        <FlatSearch />
      </Section>
      <Section title={text.bakery.section}>
        <BreadList />
      </Section>
      <Section title={text.photos.title}>
        <TripPhotos />
      </Section>
      <Section title={text.booking.title}>
        <GuestList key={language} />
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  tools: { flexDirection: 'row', justifyContent: 'space-between' },
  screen: { height: 340 },
  bread: { paddingHorizontal: 16, paddingBottom: 16 },
});

export { GuidesScreen as default };
