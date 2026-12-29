import { type FC } from 'react';

import { ArabicLabelsExample } from './ArabicLabelsExample';
import { ButtonGapExample } from './BUTTON_GAPExample';
import { CenteredOnTvExample } from './CenteredOnTvExample';
import { CentersRowsOnTvExample } from './CentersRowsOnTvExample';
import { ClaimKeysExample } from './ClaimKeysExample';
import { ClosestTextSizeExample } from './ClosestTextSizeExample';
import { ContrastExample } from './ContrastExample';
import { CreateThemeExample } from './CreateThemeExample';
import { CropAreaExample } from './CropAreaExample';
import { DateFormatterExample } from './DateFormatterExample';
import { DrawingsExample } from './DrawingsExample';
import { EnglishLabelsExample } from './EnglishLabelsExample';
import { ExtendThemeExample } from './ExtendThemeExample';
import { GapForRingExample } from './GapForRingExample';
import { GiveFocusExample } from './GiveFocusExample';
import { InitialsExample } from './InitialsExample';
import { InputReachExample } from './InputReachExample';
import { IsAppleTvExample } from './IsAppleTvExample';
import { IsIbanExample } from './IsIbanExample';
import { IsolateExample } from './IsolateExample';
import { IsWatchExample } from './IsWatchExample';
import { ListenToRemoteExample } from './ListenToRemoteExample';
import { LocalizeDigitsExample } from './LocalizeDigitsExample';
import { LocalizeTextsExample } from './LocalizeTextsExample';
import { NumberFormatterExample } from './NumberFormatterExample';
import { OverRingExample } from './OVER_RINGExample';
import { PartGapExample } from './PART_GAPExample';
import { PasswordLevelExample } from './PasswordLevelExample';
import { RingRoomExample } from './RING_ROOMExample';
import { StillOnTvExample } from './StillOnTvExample';
import { TakeFocusExample } from './TakeFocusExample';
import { ThemesExample } from './ThemesExample';
import { TipOnExample } from './TipOnExample';
import { VerbatimExample } from './VerbatimExample';
import { WholePhotoExample } from './WHOLE_PHOTOExample';

const examples: Readonly<Record<string, FC>> = {
  createTheme: CreateThemeExample,
  extendTheme: ExtendThemeExample,
  themes: ThemesExample,
  contrast: ContrastExample,
  numberFormatter: NumberFormatterExample,
  dateFormatter: DateFormatterExample,
  localizeDigits: LocalizeDigitsExample,
  localizeTexts: LocalizeTextsExample,
  isolate: IsolateExample,
  verbatim: VerbatimExample,
  englishLabels: EnglishLabelsExample,
  arabicLabels: ArabicLabelsExample,
  isIban: IsIbanExample,
  passwordLevel: PasswordLevelExample,
  tipOn: TipOnExample,
  initials: InitialsExample,
  cropArea: CropAreaExample,
  WHOLE_PHOTO: WholePhotoExample,
  closestTextSize: ClosestTextSizeExample,
  drawings: DrawingsExample,
  PART_GAP: PartGapExample,
  BUTTON_GAP: ButtonGapExample,
  gapForRing: GapForRingExample,
  RING_ROOM: RingRoomExample,
  OVER_RING: OverRingExample,
  giveFocus: GiveFocusExample,
  takeFocus: TakeFocusExample,
  listenToRemote: ListenToRemoteExample,
  claimKeys: ClaimKeysExample,
  inputReach: InputReachExample,
  isAppleTv: IsAppleTvExample,
  isWatch: IsWatchExample,
  centeredOnTv: CenteredOnTvExample,
  centersRowsOnTv: CentersRowsOnTvExample,
  stillOnTv: StillOnTvExample,
};

export { examples };
