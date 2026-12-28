import { useState, type FC } from 'react';
import { Circle, Path } from 'react-native-svg';

import {
  BoardingPass,
  Departures,
  EventPass,
  GiftCard,
  Itinerary,
  ParcelMap,
  RouteField,
  StayCard,
  TrainTicket,
  useTheme,
  useToast,
  WalletStack,
} from '@everykit/ui';

import { boardingCode, Drawing, Page, Scene, seatCodes, Section } from '@/components';
import { homeText, travelText, useFormats, useLanguage, useText } from '@/i18n';

const DeliveryMap: FC = () => {
  const { parcel: text } = useText(travelText);
  const { colors } = useTheme();

  return (
    <Drawing width={393} height={210} background={colors.surface} label={text.map}>
      <Path
        fill={colors.noteTint}
        d="M-810 150c180-30 300 30 460 8s220-20 350 2c60-22 110 10 170-2s90 6 130 22 160 24 320 6 260-30 590 4v20H-810z"
      />
      <Path fill={colors.goodTint} d="M262 18h92v62h-92zM610 0h140v58H610zM-250 74h130v42h-130z" />
      <Path
        stroke={colors.canvas}
        strokeWidth={13}
        d="M-810 66h2020M-810 124h2020M-650-10v240M-500-10v160M-380-10v240M-262-10v160M-108-10v160M-30-10v240M74-10v160M176-10v160M244-10v240M330 90v130M430-10v240M598-10v160M790-10v240M930-10v160"
      />
      <Path
        stroke={colors.primary}
        strokeWidth={6}
        strokeLinejoin="round"
        d="M74 20v46h102v58h28"
      />
      <Path
        stroke={colors.primary}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray="2 11"
        d="M204 124h126v40"
      />
      <Circle
        cx={204}
        cy={124}
        r={13}
        fill={colors.primary}
        stroke={colors.canvas}
        strokeWidth={5}
      />
      <Path
        fill={colors.primary}
        stroke={colors.canvas}
        strokeWidth={3}
        d="m330 146-15 13v18h30v-18z"
      />
    </Drawing>
  );
};

const Route: FC = () => {
  const { route: text } = useText(travelText);
  const [stops, setStops] = useState<readonly string[]>(text.stops);

  return <RouteField options={text.stations} value={stops} onChange={setStops} />;
};

const Flight: FC = () => {
  const { flight: text } = useText(travelText);
  const [inWallet, setInWallet] = useState<boolean>(false);

  return (
    <BoardingPass
      airline={text.airline}
      flight="HA 318"
      from={{ ...text.from, time: '10:05' }}
      to={{ ...text.to, time: '14:15' }}
      minutes={250}
      facts={text.facts}
      passenger={text.passenger}
      code={boardingCode}
      inWallet={inWallet}
      onAddToWallet={() => setInWallet(true)}
    />
  );
};

const Concert: FC = () => {
  const { concert: text } = useText(travelText);
  const { day } = useFormats();
  const [ticket, setTicket] = useState<number>(1);

  return (
    <EventPass
      title={text.title}
      detail={text.detail(day('2027-01-22', { weekday: 'short', day: 'numeric', month: 'long' }))}
      tickets={seatCodes.map((code, index) => ({
        id: String(index),
        place: text.seat(11 + index),
        code,
      }))}
      value={ticket}
      onChange={setTicket}
    />
  );
};

const TrainBoard: FC = () => {
  const { departures: text } = useText(travelText);
  const { onTime, late, moved, cancelled } = text.rows;
  const showToast = useToast();
  const rows = [
    { id: 'on-time', time: '16:02', ...onTime },
    { id: 'late', time: '16:07', expected: '16:19', ...late },
    { id: 'moved', time: '16:11', hasNewTrack: true, ...moved },
    { id: 'cancelled', time: '16:15', isCancelled: true, ...cancelled },
  ];

  return (
    <Departures
      label={text.title}
      rows={rows}
      onPressRow={(id) => showToast(rows.find((row) => row.id === id)?.to ?? id)}
    />
  );
};

const ToThePier: FC = () => {
  const { changes: text } = useText(travelText);

  return (
    <Itinerary
      stops={[
        { id: 'home', time: '12:04', name: text.home, legs: [{ icon: 'walk', text: text.walk }] },
        {
          id: 'tram',
          time: '12:08',
          name: text.tramStop,
          legs: [{ icon: 'tram', line: text.tram, text: text.stopCount, via: text.via }],
        },
        {
          id: 'ferry',
          time: '12:26',
          name: text.ferryStop,
          legs: [
            { icon: 'clock', text: text.change },
            { icon: 'ferry', line: text.ferry, text: text.ferryLate, isLate: true },
          ],
        },
        { id: 'pier', time: '12:47', name: text.pier },
      ]}
    />
  );
};

const Wallet: FC = () => {
  const { wallet: text } = useText(travelText);
  const { day } = useFormats();
  const [card, setCard] = useState<string>('account');

  return (
    <WalletStack
      label={text.label}
      cards={[
        { id: 'library', icon: 'book', number: '20 771 4', ...text.library },
        {
          id: 'climbing',
          icon: 'mountain',
          number: text.validUntil(day('2027-06-30', { month: 'long' })),
          look: 'tint',
          ...text.climbing,
        },
        {
          id: 'transport',
          icon: 'tram',
          number: text.until(day('2027-01-31')),
          look: 'accent',
          ...text.transport,
        },
        { id: 'account', icon: 'card', look: 'primary', ...text.account },
      ]}
      value={card}
      onChange={setCard}
    />
  );
};

const TravelScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(travelText);
  const { train, hotel, parcel, gift, datedGift } = text;
  const language = useLanguage();
  const showToast = useToast();

  return (
    <Page title={pages.travel}>
      <Section title={text.route.title}>
        <Route key={language} />
      </Section>
      <Section title={text.flight.title}>
        <Flight />
      </Section>
      <Section title={train.title}>
        <TrainTicket
          from={train.from}
          to={train.to}
          day="2027-01-09"
          departs="08:14"
          arrives="13:29"
          detail={train.detail}
          facts={train.facts}
          note={train.note}
        />
      </Section>
      <Section title={text.concert.section}>
        <Concert />
      </Section>
      <Section title={text.departures.title}>
        <TrainBoard />
      </Section>
      <Section title={text.changes.title}>
        <ToThePier />
      </Section>
      <Section title={hotel.title}>
        <StayCard
          name={hotel.name}
          detail={hotel.detail}
          picture={<Scene name="coast" />}
          from="2027-01-14"
          until="2027-01-18"
          arriveFrom="15:00"
          leaveBy="11:00"
          doorCode="5082"
          onDirections={() => showToast(text.opensMap)}
        />
      </Section>
      <Section title={parcel.section}>
        <ParcelMap
          map={<DeliveryMap />}
          title={parcel.title}
          detail={parcel.detail}
          step={3}
          stepCount={4}
          stepName={parcel.step}
          courier={{ name: parcel.courier, detail: parcel.van }}
          onCall={() => showToast(parcel.calling)}
        />
      </Section>
      <Section title={text.wallet.title}>
        <Wallet />
      </Section>
      <Section title={gift.title}>
        <GiftCard
          amount={50}
          currency={gift.currency}
          shop={gift.shop}
          from={gift.from}
          note={gift.note}
          code="PLUM 7741 OAT"
          onCopy={() => showToast(text.copied)}
        />
      </Section>
      <Section title={datedGift.title}>
        <GiftCard
          amount={25}
          currency={datedGift.currency}
          shop={datedGift.shop}
          from={datedGift.from}
          until="2028-03-31"
          code="FERN 2096 KEY"
          onCopy={() => showToast(text.copied)}
        />
      </Section>
    </Page>
  );
};

export { TravelScreen as default };
