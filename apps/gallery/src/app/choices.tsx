import { useState, type FC } from 'react';

import {
  AgreementScale,
  Card,
  Checkbox,
  Chips,
  Consent,
  LanguagePicker,
  MoodPicker,
  RadioGroup,
  RangeSlider,
  Rating,
  ScoreScale,
  Segments,
  Slider,
  Stepper,
  StopSlider,
  Switch,
  useToast,
  WishFilter,
  type Agreement,
  type IconName,
  type Mood,
  type NumberRange,
  type Option,
  type Wishes,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { choicesText, homeText, useFormats, useText } from '@/i18n';

type Span = 'day' | 'week' | 'month';
type Delivery = 'post' | 'courier' | 'pickup';
type Filter = 'new' | 'sale' | 'near' | 'open';
type Repeat = 'once' | 'weekly';
type Budget = 'tent' | 'room' | 'treat' | 'honeymoon';
type Ingredient = 'mushrooms' | 'nuts' | 'garlic';
type Use = 'clinic' | 'app' | 'research' | 'news';
type Reason = 'sleep' | 'friends' | 'food';
type LanguageCode = 'pt' | 'uk' | 'ar' | 'ja';

const SPANS: readonly Span[] = ['day', 'week', 'month'];
const DELIVERIES: readonly Delivery[] = ['post', 'courier', 'pickup'];
const COURIER_PRICE: number = 6.5;
const REPEATS: readonly Repeat[] = ['once', 'weekly'];
const BUDGETS: readonly Budget[] = ['tent', 'room', 'treat', 'honeymoon'];
const INGREDIENTS: readonly Ingredient[] = ['mushrooms', 'nuts', 'garlic'];
const REASONS: readonly Reason[] = ['sleep', 'friends', 'food'];

const FILTERS: readonly { readonly value: Filter; readonly icon?: IconName }[] = [
  { value: 'new' },
  { value: 'sale', icon: 'tag' },
  { value: 'near', icon: 'pin' },
  { value: 'open' },
];

const USES: readonly { readonly value: Use; readonly required?: boolean }[] = [
  { value: 'clinic', required: true },
  { value: 'app' },
  { value: 'research' },
  { value: 'news' },
];

/** Each language in its own words. */
const LANGUAGES: readonly Option<LanguageCode>[] = [
  { value: 'pt', label: 'Português' },
  { value: 'uk', label: 'Українська' },
  { value: 'ar', label: 'العربية' },
  { value: 'ja', label: '日本語' },
];

/** Cabins for each step of €10, from €40 up. */
const CABINS: readonly number[] = [
  1, 2, 4, 9, 14, 21, 26, 24, 19, 17, 12, 13, 8, 6, 7, 4, 3, 2, 1, 1,
];

const ChoicesScreen: FC = () => {
  const text = useText(choicesText);
  const { pages } = useText(homeText);
  const { money, price } = useFormats();
  const showToast = useToast();
  const [span, setSpan] = useState<Span>('week');
  const [delivery, setDelivery] = useState<Delivery>('post');
  const [filters, setFilters] = useState<readonly Filter[]>(['sale']);
  const [isGift, setIsGift] = useState<boolean>(true);
  const [hasCard, setHasCard] = useState<boolean>(false);
  const [isNotified, setIsNotified] = useState<boolean>(true);
  const [cups, setCups] = useState<number>(2);
  const [repeat, setRepeat] = useState<Repeat>('once');
  const [distance, setDistance] = useState<number>(18);
  const [range, setRange] = useState<NumberRange>([20, 65]);
  const [night, setNight] = useState<NumberRange>([80, 160]);
  const [budget, setBudget] = useState<Budget>('room');
  const [stars, setStars] = useState<number>(4);
  const [score, setScore] = useState<number>(8);
  const [sleep, setSleep] = useState<Agreement>(4);
  const [results, setResults] = useState<Agreement>();
  const [mood, setMood] = useState<Mood>(4);
  const [reasons, setReasons] = useState<readonly Reason[]>(['friends']);
  const [wishes, setWishes] = useState<Wishes<Ingredient>>({ mushrooms: 'with', nuts: 'without' });
  const [uses, setUses] = useState<readonly Use[]>(['app']);
  const [language, setLanguage] = useState<LanguageCode>('uk');
  const isAllChecked = isGift && hasCard;

  const writeEuros = (euros: number): string => money(euros, 'EUR');

  const setAll = (checked: boolean): void => {
    setIsGift(checked);
    setHasCard(checked);
  };

  return (
    <Page title={pages.choices}>
      <Section title={text.few.title}>
        <Segments
          label={text.few.span}
          options={SPANS.map((value) => ({ value, label: text.few.spans[value] }))}
          value={span}
          onChange={setSpan}
        />
        <RadioGroup
          label={text.few.delivery}
          options={DELIVERIES.map((value) => ({
            value,
            ...text.few[value],
            end: value === 'courier' ? price(COURIER_PRICE, 'EUR') : text.few.free,
          }))}
          value={delivery}
          onChange={setDelivery}
        />
        <RadioGroup
          label={text.few.repeat}
          options={REPEATS.map((value) => ({ value, label: text.few.repeats[value] }))}
          value={repeat}
          onChange={setRepeat}
        />
      </Section>
      <Section title={text.language}>
        <LanguagePicker
          label={text.language}
          options={LANGUAGES.map((option) => ({
            ...option,
            translation: text.languages[option.value],
          }))}
          value={language}
          onChange={setLanguage}
        />
      </Section>
      <Section title={text.any.title}>
        <Chips
          label={text.any.label}
          options={FILTERS.map((filter) => ({ ...filter, label: text.any.filters[filter.value] }))}
          value={filters}
          onChange={setFilters}
        />
        <Card>
          <Checkbox
            checked={isAllChecked || (isGift || hasCard ? 'mixed' : false)}
            onChange={setAll}
          >
            {text.any.everything}
          </Checkbox>
          <Checkbox checked={isGift} onChange={setIsGift}>
            {text.any.gift}
          </Checkbox>
          <Checkbox checked={hasCard} onChange={setHasCard}>
            {text.any.card}
          </Checkbox>
        </Card>
      </Section>
      <Section title={text.switches.title}>
        <Card>
          <Switch value={isNotified} onChange={setIsNotified}>
            {text.switches.ships}
          </Switch>
          <Switch value={false} onChange={setIsNotified} disabled>
            {text.switches.messages}
          </Switch>
          <Stepper label={text.switches.cups} value={cups} min={1} max={9} onChange={setCups} />
        </Card>
      </Section>
      <Section title={text.between.title}>
        <Slider
          label={text.between.distance}
          min={1}
          max={50}
          value={distance}
          onChange={setDistance}
          format={text.between.kilometres}
        />
        <Slider label={text.between.volume} value={60} onChange={setDistance} disabled />
        <RangeSlider
          label={text.between.price}
          value={range}
          onChange={setRange}
          format={writeEuros}
        />
        <RangeSlider
          label={text.between.night}
          min={40}
          max={240}
          step={10}
          value={night}
          onChange={setNight}
          format={writeEuros}
          counts={CABINS}
        />
        <StopSlider
          label={text.between.budget}
          stops={BUDGETS.map((value) => ({ value, ...text.between.budgets[value] }))}
          value={budget}
          onChange={setBudget}
        />
      </Section>
      <Section title={text.rating.title}>
        <Rating label={text.rating.yours} value={stars} onChange={setStars} />
        <Rating label={text.rating.guests} value={4.3} size="small" />
      </Section>
      <Section title={text.visit.title}>
        <ScoreScale
          label={text.visit.dentist}
          value={score}
          onChange={setScore}
          lowest={text.visit.lowest}
          highest={text.visit.highest}
        />
        <AgreementScale label={text.visit.sleep} value={sleep} onChange={setSleep} />
        <AgreementScale label={text.visit.results} value={results} onChange={setResults} />
      </Section>
      <Section title={text.today.title}>
        <MoodPicker label={text.today.title} value={mood} onChange={setMood} />
        <Chips
          label={text.today.why}
          options={REASONS.map((value) => ({ value, label: text.today.reasons[value] }))}
          value={reasons}
          onChange={setReasons}
        />
      </Section>
      <Section title={text.wishes.title}>
        <WishFilter
          label={text.wishes.label}
          options={INGREDIENTS.map((value) => ({ value, label: text.wishes.ingredients[value] }))}
          value={wishes}
          onChange={setWishes}
        />
      </Section>
      <Section title={text.consent.title}>
        <Consent
          label={text.consent.title}
          parts={USES.map((use) => ({ ...use, ...text.consent[use.value] }))}
          value={uses}
          onChange={setUses}
          onSubmit={() => showToast(text.consent.saved, { icon: 'check' })}
          hint={text.consent.hint}
        />
      </Section>
    </Page>
  );
};

export { ChoicesScreen as default };
