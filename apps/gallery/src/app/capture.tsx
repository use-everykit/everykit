import { useEffect, useState, type FC } from 'react';
import { Path } from 'react-native-svg';

import {
  BuyButton,
  ColorMixer,
  cropArea,
  CropField,
  FormatBar,
  RichTextField,
  ScanFrame,
  Segments,
  Sentence,
  SentencePick,
  SentenceTime,
  Text,
  useRichText,
  useTheme,
  useToast,
  VoiceField,
  WhenField,
  WHOLE_PHOTO,
  type Crop,
  type SpokenText,
  type TextBlock,
} from '@everykit/ui';

import { Drawing, Page, Scene, Section } from '@/components';
import { captureSamples, captureText, homeText, useFormats, useLanguage, useText } from '@/i18n';

type Days = 'work' | 'weekend' | 'all';
type Sound = 'birds' | 'kettle' | 'radio';
type Shape = 'square' | 'portrait' | 'wide';

const LEVELS: readonly number[] = Array.from({ length: 60 }, (_, index) =>
  Math.abs(Math.sin(index * 1.7) * Math.cos(index * 0.31)),
);

const DAYS: readonly Days[] = ['work', 'weekend', 'all'];
const SOUNDS: readonly Sound[] = ['birds', 'kettle', 'radio'];
const SHAPES: readonly Shape[] = ['square', 'portrait', 'wide'];
const RATIOS: Readonly<Record<Shape, number>> = { square: 1, portrait: 4 / 5, wide: 16 / 9 };
const PHOTO = { width: 3600, height: 2700 };

const Report: FC = () => {
  const samples = useText(captureSamples);
  const { report: text } = useText(captureText);
  const [report, setReport] = useState<readonly TextBlock[]>(samples.report);
  const editor = useRichText(report, setReport);

  return (
    <>
      <RichTextField label={text.label} editor={editor} />
      <FormatBar
        editor={editor}
        items={['bold', 'italic', 'underline', 'strike', 'heading', 'bullet', 'number', 'undo']}
      />
    </>
  );
};

const Shopping: FC = () => {
  const { shopping } = useText(captureSamples);
  const { shopping: text } = useText(captureText);
  const [words, setWords] = useState<readonly SpokenText[]>(shopping);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [ticks, setTicks] = useState<number>(LEVELS.length);

  useEffect(() => {
    if (!isListening) return undefined;
    const timer = setInterval(() => setTicks((count) => count + 1), 100);
    return (): void => clearInterval(timer);
  }, [isListening]);

  const listen = (next: boolean): void => {
    setIsListening(next);
    setWords(next ? [] : shopping);
    if (next) setTicks(0);
  };

  return (
    <VoiceField
      label={text.label}
      value={words}
      onChange={setWords}
      isListening={isListening}
      onListeningChange={listen}
      levels={Array.from({ length: ticks }, (_, index) => LEVELS[index % LEVELS.length] ?? 0)}
      seconds={Math.round(ticks / 10)}
      placeholder={text.placeholder}
      hint={text.hint}
    />
  );
};

const Alarm: FC = () => {
  const { alarm: text } = useText(captureText);
  const [time, setTime] = useState<string>('07:00');
  const [days, setDays] = useState<Days>('work');
  const [sound, setSound] = useState<Sound>('birds');

  return (
    <Sentence label={text.label}>
      {text.wake} <SentenceTime label={text.time} value={time} onChange={setTime} /> {text.on}{' '}
      <SentencePick
        label={text.days}
        options={DAYS.map((value) => ({ value, label: text.dayChoices[value] }))}
        value={days}
        onChange={setDays}
      />{' '}
      {text.with}{' '}
      <SentencePick
        label={text.sound}
        options={SOUNDS.map((value) => ({ value, label: text.sounds[value] }))}
        value={sound}
        onChange={setSound}
      />
      {text.end}
    </Sentence>
  );
};

const FlourBag: FC<{ readonly isLit: boolean }> = ({ isLit }) => {
  const { colors } = useTheme();

  return (
    <Drawing width={360} height={250}>
      <Path d="M-820 242 1180 86V250H-820Z" fill={isLit ? colors.muted : colors.primary} />
      <Path d="m112 40 130-12 14 176-134 12Z" fill={isLit ? colors.accent : colors.line} />
      <Path d="m119 124 131-11 5 62-131 12Z" fill={colors.tint} />
      <Path
        d="m134 134 3 40m5-41 3 40m8-41 3 40m4-41 3 40m10-41 3 40m5-41 3 40m9-41 3 40m4-41 3 40m8-41 3 40m6-41 3 40m8-41 3 40"
        stroke={colors.onTint}
        strokeWidth={3}
      />
    </Drawing>
  );
};

const Scanner: FC = () => {
  const { scan: text } = useText(captureText);
  const showToast = useToast();
  const [torch, setTorch] = useState<boolean>(false);

  return (
    <ScanFrame
      camera={<FlourBag isLit={torch} />}
      hint={text.hint}
      torch={torch}
      onTorchChange={setTorch}
      onPickPhoto={() => showToast(text.pickPhoto)}
    />
  );
};

const HousePhoto: FC = () => {
  const { crop: text } = useText(captureText);
  const { number } = useFormats();
  const [shape, setShape] = useState<Shape>('square');
  const [crop, setCrop] = useState<Crop>(WHOLE_PHOTO);
  const { left, top } = cropArea(crop, PHOTO, RATIOS[shape]);

  return (
    <>
      <Segments
        label={text.shape}
        options={SHAPES.map((value) => ({ value, label: text.shapes[value] }))}
        value={shape}
        onChange={setShape}
      />
      <CropField
        label={text.photo}
        picture={<Scene name="coast" />}
        size={PHOTO}
        shape={RATIOS[shape]}
        value={crop}
        onChange={setCrop}
      />
      <Text variant="small" color="muted">
        {text.cut(number(left), number(top))}
      </Text>
    </>
  );
};

const BakeryColor: FC = () => {
  const { color: text } = useText(captureText);
  const [color, setColor] = useState<string>('#d9955b');

  return <ColorMixer value={color} onChange={setColor} against="#ffffff" sample={text.sample} />;
};

const Reminder: FC = () => {
  const { when: text } = useText(captureText);
  const [when, setWhen] = useState<string | undefined>('2027-01-08T09:00');

  return (
    <WhenField
      label={text.plumber}
      value={when}
      onChange={setWhen}
      today="2027-01-04"
      min="2027-01-04"
      picks={[
        { value: '2027-01-05T12:00', label: text.tomorrow },
        { value: '2027-01-08T09:00', label: text.friday },
        { value: '2027-01-25T09:00', label: text.later },
      ]}
    />
  );
};

const FirstDate: FC = () => {
  const { when: text } = useText(captureText);
  const [when, setWhen] = useState<string | undefined>(undefined);

  return <WhenField label={text.haircut} value={when} onChange={setWhen} step={15} />;
};

const Bread: FC = () => {
  const { buy: text } = useText(captureText);
  const showToast = useToast();
  const [count, setCount] = useState<number>(2);

  return (
    <>
      <BuyButton
        price={4.8}
        currency={text.currency}
        quantity={count}
        onQuantityChange={setCount}
        max={6}
        onPress={() => showToast(text.loaves(count))}
      >
        {text.loaf}
      </BuyButton>
      <BuyButton price={12} currency={text.currency} onPress={() => showToast(text.booked)}>
        {text.tasting}
      </BuyButton>
      <BuyButton
        price={3.9}
        currency={text.currency}
        disabled
        onPress={() => showToast(text.rollsBack)}
      >
        {text.rolls}
      </BuyButton>
    </>
  );
};

const CaptureScreen: FC = () => {
  const text = useText(captureText);
  const { pages } = useText(homeText);
  const language = useLanguage();

  return (
    <Page title={pages.capture}>
      <Section title={text.report.title}>
        <Report key={language} />
      </Section>
      <Section title={text.shopping.title}>
        <Shopping key={language} />
      </Section>
      <Section title={text.alarm.title}>
        <Alarm />
      </Section>
      <Section title={text.when.title}>
        <Reminder />
        <FirstDate />
      </Section>
      <Section title={text.scan.title}>
        <Scanner />
      </Section>
      <Section title={text.crop.title}>
        <HousePhoto />
      </Section>
      <Section title={text.color.title}>
        <BakeryColor />
      </Section>
      <Section title={text.buy.title}>
        <Bread />
      </Section>
    </Page>
  );
};

export { CaptureScreen as default };
