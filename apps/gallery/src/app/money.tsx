import { useState, type FC } from 'react';

import {
  AmountPad,
  Button,
  CardField,
  CouponField,
  ExchangeField,
  IbanField,
  MoneyField,
  PinPad,
  Segments,
  TipPicker,
  UnitField,
  useToast,
  type CardDetails,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, moneyText, useDigits, useFormats, useText } from '@/i18n';

type Kind = 'flour' | 'oven' | 'road';

interface Conversion {
  readonly start: number;
  readonly convert: (first: number) => number;
  readonly convertBack: (second: number) => number;
}

const KINDS: readonly Kind[] = ['flour', 'oven', 'road'];

const CONVERSIONS: Readonly<Record<Kind, Conversion>> = {
  flour: {
    start: 2,
    convert: (cups) => cups * 125,
    convertBack: (grams) => grams / 125,
  },
  oven: {
    start: 450,
    convert: (fahrenheit) => ((fahrenheit - 32) * 5) / 9,
    convertBack: (celsius) => (celsius * 9) / 5 + 32,
  },
  road: {
    start: 26.2,
    convert: (miles) => miles * 1.609344,
    convertBack: (kilometres) => kilometres / 1.609344,
  },
};

const BALANCE: number = 184.2;
const YEN_FOR_A_EURO: number = 162.4;
const PIN: string = '2580';
const TEST_CARD: string = '4242 4242 4242 4242';
const COUPON: string = 'FIRSTLOAF';

const Sending: FC = () => {
  const { sending: text } = useText(moneyText);
  const { price } = useFormats();
  const showToast = useToast();
  const [amount, setAmount] = useState<string>('24.5');
  const left = BALANCE - Number(amount);

  return (
    <Section title={text.title}>
      <AmountPad
        label={text.amount}
        currency="EUR"
        value={amount}
        onChange={setAmount}
        presets={[10, 25, 50]}
        hint={text.left(price(left, 'EUR'))}
        error={left < 0 ? text.missing(price(-left, 'EUR')) : undefined}
        action={
          <Button
            disabled={left < 0 || Number(amount) === 0}
            onPress={() => showToast(text.sent, { icon: 'check' })}
          >
            {text.send}
          </Button>
        }
      />
    </Section>
  );
};

const Unlocking: FC = () => {
  const { unlock: text } = useText(moneyText);
  const digits = useDigits();
  const showToast = useToast();
  const [pin, setPin] = useState<string>('25');
  const isWrong = pin.length === PIN.length && pin !== PIN;

  return (
    <Section title={text.title}>
      <PinPad
        label={text.label(digits(PIN))}
        value={pin}
        onChange={setPin}
        onComplete={(whole) => {
          if (whole === PIN) showToast(text.unlocked, { icon: 'unlock' });
        }}
        error={isWrong ? text.wrong : undefined}
        biometrics="face"
        onBiometrics={() => setPin(PIN)}
      />
    </Section>
  );
};

const Paying: FC = () => {
  const { paying: text } = useText(moneyText);
  const showToast = useToast();
  const [card, setCard] = useState<CardDetails>({ number: '', expiry: '', code: '' });
  const [iban, setIban] = useState<string>('PT50000201231234567890154');
  const [coupon, setCoupon] = useState<string>();
  const isKnown = coupon === COUPON;

  return (
    <Section title={text.title}>
      <CardField
        label={text.card}
        value={card}
        onChange={setCard}
        onComplete={() => showToast(text.cardDone, { icon: 'check' })}
        hint={text.cardHint(TEST_CARD)}
      />
      <IbanField label={text.iban} value={iban} onChange={setIban} />
      <CouponField
        label={text.coupon}
        applied={
          isKnown ? { code: COUPON, title: text.discount, detail: text.discountDetail } : undefined
        }
        onApply={setCoupon}
        onRemove={() => setCoupon(undefined)}
        error={coupon === undefined || isKnown ? undefined : text.unknownCoupon(COUPON)}
      />
    </Section>
  );
};

const MoneyScreen: FC = () => {
  const text = useText(moneyText);
  const { pages } = useText(homeText);
  const [price, setPrice] = useState<string>('240');
  const [saving, setSaving] = useState<string>('');
  const [kind, setKind] = useState<Kind>('flour');
  const [measure, setMeasure] = useState<number | undefined>(CONVERSIONS.flour.start);
  const [isToYen, setIsToYen] = useState<boolean>(true);
  const [exchange, setExchange] = useState<number | undefined>(250);
  const [tip, setTip] = useState<number>(0.1);
  const [isRounded, setIsRounded] = useState<boolean>(false);
  const { convert, convertBack } = CONVERSIONS[kind];

  return (
    <Page title={pages.money}>
      <Section title={text.amounts.title}>
        <MoneyField
          label={text.amounts.amount}
          currency="EUR"
          value={price}
          onChange={setPrice}
          max={512.4}
          hint={text.amounts.balance}
          error={Number(price) > 512.4 ? text.amounts.tooMuch : undefined}
        />
        <MoneyField
          label={text.amounts.saving}
          currency="JPY"
          value={saving}
          onChange={setSaving}
        />
      </Section>
      <Sending />
      <Unlocking />
      <Paying />
      <Section title={text.tip}>
        <TipPicker
          label={text.tip}
          bill={64}
          currency="EUR"
          value={tip}
          onChange={setTip}
          roundUp={isRounded}
          onRoundUpChange={setIsRounded}
        />
      </Section>
      <Section title={text.units.title}>
        <Segments
          label={text.units.label}
          options={KINDS.map((value) => ({ value, label: text.units.kinds[value] }))}
          value={kind}
          onChange={(next) => {
            setKind(next);
            setMeasure(CONVERSIONS[next].start);
          }}
        />
        <UnitField
          units={text.units.names[kind]}
          value={measure}
          onChange={setMeasure}
          convert={convert}
          convertBack={convertBack}
          hint={text.units.hint}
        />
      </Section>
      <Section title={text.exchange.title}>
        <ExchangeField
          currencies={isToYen ? ['EUR', 'JPY'] : ['JPY', 'EUR']}
          rate={isToYen ? YEN_FOR_A_EURO : 1 / YEN_FOR_A_EURO}
          value={exchange}
          onChange={setExchange}
          onSwap={() => setIsToYen(!isToYen)}
          hint={text.exchange.rate(YEN_FOR_A_EURO)}
        />
      </Section>
    </Page>
  );
};

export { MoneyScreen as default };
