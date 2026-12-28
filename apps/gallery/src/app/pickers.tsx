import { useState, type FC } from 'react';

import {
  GuestPicker,
  PermissionGrid,
  Ranking,
  SeatMap,
  Shares,
  SizePicker,
  Swatches,
  Text,
  useToast,
  VariantGrid,
  type GuestKind,
  type Option,
  type PermissionRole,
  type Permissions,
  type Share,
  type SizeOption,
  type Swatch,
  type Variant,
  type VariantRow,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, pickersText, useDigits, useFormats, useText } from '@/i18n';

type Glaze = 'plum' | 'sea' | 'moss' | 'brick' | 'oat';
type Shirt = 'home' | 'away' | 'keeper';
type ShirtSize = 's' | 'm' | 'l' | 'xl';
type Guest = 'adults' | 'children' | 'pets';
type Job = 'owner' | 'baker' | 'till';
type Place = 'lake' | 'hut' | 'grandma' | 'home';
type Cost = 'pitch' | 'youth' | 'kit' | 'bus';
type Right = 'orders' | 'prices' | 'refunds' | 'recipes';

const GLAZES: readonly Pick<Swatch<Glaze>, 'value' | 'color'>[] = [
  { value: 'plum', color: '#4a1942' },
  { value: 'sea', color: '#0b4a5c' },
  { value: 'moss', color: '#2f5d1e' },
  { value: 'brick', color: '#96290f' },
  { value: 'oat', color: '#f6efe2' },
];

const PLACES: readonly Place[] = ['lake', 'hut', 'grandma', 'home'];

const CLUB_MONEY: readonly Omit<Share<Cost>, 'label'>[] = [
  { value: 'pitch', amount: 40, color: 'primary' },
  { value: 'youth', amount: 30, color: 'accent' },
  { value: 'kit', amount: 20, color: 'good' },
  { value: 'bus', amount: 10, color: 'note' },
];

const USUAL_SIZE: string = '40';
const SOLD_OUT: readonly string[] = ['38', '43', '44'];

const SHOE_SIZES: readonly Omit<SizeOption<string>, 'label'>[] = Array.from(
  { length: 10 },
  (_, index) => {
    const size = String(36 + index);
    return { value: size, soldOut: SOLD_OUT.includes(size) };
  },
);

const SHIRTS: readonly Pick<VariantRow<Shirt>, 'value' | 'color'>[] = [
  { value: 'home', color: '#0b4a5c' },
  { value: 'away', color: '#ffd66b' },
  { value: 'keeper', color: '#2f5d1e' },
];

const SHIRT_SIZES: readonly Option<ShirtSize>[] = [
  { value: 's', label: 'S' },
  { value: 'm', label: 'M' },
  { value: 'l', label: 'L' },
  { value: 'xl', label: 'XL' },
];

const STOCK: Readonly<Record<Shirt, Readonly<Record<ShirtSize, number>>>> = {
  home: { s: 4, m: 12, l: 9, xl: 2 },
  away: { s: 0, m: 3, l: 7, xl: 7 },
  keeper: { s: 1, m: 0, l: 2, xl: 0 },
};

const GUESTS: readonly Pick<GuestKind<Guest>, 'value' | 'min' | 'max'>[] = [
  { value: 'adults', min: 1 },
  { value: 'children' },
  { value: 'pets', max: 2 },
];

const BEDS: number = 6;

const JOBS: readonly Pick<PermissionRole<Job>, 'value' | 'locked'>[] = [
  { value: 'owner', locked: true },
  { value: 'baker' },
  { value: 'till' },
];

const RIGHTS: readonly Right[] = ['orders', 'prices', 'refunds', 'recipes'];

const TAKEN_SEATS: readonly string[] = ['1A', '2C', '2D', '3A', '4B', '5C', '6A', '6B'];

const PickersScreen: FC = () => {
  const text = useText(pickersText);
  const { pages } = useText(homeText);
  const digits = useDigits();
  const { day } = useFormats();
  const showToast = useToast();
  const [glaze, setGlaze] = useState<Glaze>('plum');
  const [shoeSize, setShoeSize] = useState<string>(USUAL_SIZE);
  const [shirt, setShirt] = useState<Variant<Shirt, ShirtSize>>({ row: 'away', column: 'l' });
  const [guests, setGuests] = useState<Readonly<Record<Guest, number>>>({
    adults: 2,
    children: 1,
    pets: 1,
  });
  const [seats, setSeats] = useState<readonly string[]>(['4C', '4D']);
  const [rights, setRights] = useState<Permissions<Right, Job>>({
    orders: ['owner', 'baker', 'till'],
    prices: ['owner'],
    refunds: ['owner', 'till'],
    recipes: ['owner', 'baker'],
  });
  const [places, setPlaces] = useState<readonly Place[]>(PLACES);
  const [costs, setCosts] = useState<readonly Omit<Share<Cost>, 'label'>[]>(CLUB_MONEY);
  const freeBeds = BEDS - guests.adults - guests.children;
  const whereTo = text.august.title(day('2027-08-01', { month: 'long' }));

  const shoeHint = (): string => {
    if (SOLD_OUT.includes(shoeSize)) return text.shoes.soldOut;
    return shoeSize === USUAL_SIZE ? text.shoes.usual(Number(shoeSize)) : text.shoes.fit;
  };

  return (
    <Page title={pages.pickers}>
      <Section title={text.glaze.title}>
        <Swatches
          label={text.glaze.title}
          options={GLAZES.map((swatch) => ({ ...swatch, label: text.glaze.names[swatch.value] }))}
          value={glaze}
          onChange={setGlaze}
        />
      </Section>
      <Section title={text.shoes.title}>
        <SizePicker
          label={text.shoes.title}
          options={SHOE_SIZES.map((size) => ({ ...size, label: digits(size.value) }))}
          value={shoeSize}
          onChange={setShoeSize}
          usual={USUAL_SIZE}
          hint={shoeHint()}
          onNotify={(size) => showToast(text.shoes.weWrite(Number(size)))}
        />
      </Section>
      <Section title={text.shirt.title}>
        <VariantGrid
          label={text.shirt.label}
          rows={SHIRTS.map((row) => ({ ...row, label: text.shirt.names[row.value] }))}
          columns={SHIRT_SIZES}
          stock={(row, column) => STOCK[row][column]}
          value={shirt}
          onChange={setShirt}
        />
      </Section>
      <Section title={text.guests.title}>
        <GuestPicker
          label={text.guests.label}
          options={GUESTS.map((kind) => ({ ...kind, ...text.guests.kinds[kind.value] }))}
          value={guests}
          onChange={setGuests}
          max={BEDS}
          hint={freeBeds === 0 ? text.guests.full : text.guests.spareBeds(freeBeds)}
        />
      </Section>
      <Section title={text.train.title}>
        <SeatMap
          label={text.train.label}
          layout="2+2"
          rows={6}
          rowsPerTable={2}
          taken={TAKEN_SEATS}
          max={2}
          value={seats}
          onChange={setSeats}
        />
        <Text>{seats.length === 0 ? text.train.none : text.train.seats(seats)}</Text>
      </Section>
      <Section title={text.rights.title}>
        <PermissionGrid
          label={text.rights.label}
          roles={JOBS.map((job) => ({ ...job, label: text.rights.jobs[job.value] }))}
          actions={RIGHTS.map((value) => ({ value, label: text.rights.names[value] }))}
          value={rights}
          onChange={setRights}
        />
      </Section>
      <Section title={whereTo}>
        <Ranking
          label={whereTo}
          items={places.map((value) => ({ value, label: text.august.places[value] }))}
          onChange={(ranked) => setPlaces(ranked.map(({ value }) => value))}
        />
      </Section>
      <Section title={text.club.title}>
        <Shares
          label={text.club.title}
          shares={costs.map((cost) => ({ ...cost, label: text.club.parts[cost.value] }))}
          onChange={setCosts}
        />
      </Section>
    </Page>
  );
};

export { PickersScreen as default };
