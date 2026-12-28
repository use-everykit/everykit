import { type FC } from 'react';

import { AgreementScaleExample } from './AgreementScaleExample';
import { CheckboxExample } from './CheckboxExample';
import { ChipsExample } from './ChipsExample';
import { ColorMixerExample } from './ColorMixerExample';
import { ConsentExample } from './ConsentExample';
import { GuestPickerExample } from './GuestPickerExample';
import { LanguagePickerExample } from './LanguagePickerExample';
import { MoodPickerExample } from './MoodPickerExample';
import { PermissionGridExample } from './PermissionGridExample';
import { RadioGroupExample } from './RadioGroupExample';
import { RangeSliderExample } from './RangeSliderExample';
import { RankingExample } from './RankingExample';
import { RatingExample } from './RatingExample';
import { ScoreScaleExample } from './ScoreScaleExample';
import { SeatMapExample } from './SeatMapExample';
import { SegmentsExample } from './SegmentsExample';
import { SharesExample } from './SharesExample';
import { SizePickerExample } from './SizePickerExample';
import { SliderExample } from './SliderExample';
import { StepperExample } from './StepperExample';
import { StopSliderExample } from './StopSliderExample';
import { SwatchesExample } from './SwatchesExample';
import { SwitchExample } from './SwitchExample';
import { TextSizePickerExample } from './TextSizePickerExample';
import { TipPickerExample } from './TipPickerExample';
import { VariantGridExample } from './VariantGridExample';
import { WishFilterExample } from './WishFilterExample';

const examples: Readonly<Record<string, FC>> = {
  Checkbox: CheckboxExample,
  Switch: SwitchExample,
  RadioGroup: RadioGroupExample,
  Segments: SegmentsExample,
  Chips: ChipsExample,
  Slider: SliderExample,
  RangeSlider: RangeSliderExample,
  StopSlider: StopSliderExample,
  Stepper: StepperExample,
  GuestPicker: GuestPickerExample,
  TipPicker: TipPickerExample,
  Rating: RatingExample,
  ScoreScale: ScoreScaleExample,
  AgreementScale: AgreementScaleExample,
  MoodPicker: MoodPickerExample,
  Swatches: SwatchesExample,
  ColorMixer: ColorMixerExample,
  SizePicker: SizePickerExample,
  VariantGrid: VariantGridExample,
  SeatMap: SeatMapExample,
  LanguagePicker: LanguagePickerExample,
  TextSizePicker: TextSizePickerExample,
  PermissionGrid: PermissionGridExample,
  Consent: ConsentExample,
  WishFilter: WishFilterExample,
  Ranking: RankingExample,
  Shares: SharesExample,
};

export { examples };
