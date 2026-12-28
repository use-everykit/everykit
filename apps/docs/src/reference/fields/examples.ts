import { type FC } from 'react';

import { AddressFieldExample } from './AddressFieldExample';
import { AmountPadExample } from './AmountPadExample';
import { CardFieldExample } from './CardFieldExample';
import { CodeFieldExample } from './CodeFieldExample';
import { ComposerExample } from './ComposerExample';
import { CouponFieldExample } from './CouponFieldExample';
import { CropFieldExample } from './CropFieldExample';
import { ExchangeFieldExample } from './ExchangeFieldExample';
import { FileFieldExample } from './FileFieldExample';
import { FormatBarExample } from './FormatBarExample';
import { IbanFieldExample } from './IbanFieldExample';
import { MentionFieldExample } from './MentionFieldExample';
import { MoneyFieldExample } from './MoneyFieldExample';
import { PasswordFieldExample } from './PasswordFieldExample';
import { PhoneFieldExample } from './PhoneFieldExample';
import { PinPadExample } from './PinPadExample';
import { RecentSearchesExample } from './RecentSearchesExample';
import { RichTextExample } from './RichTextExample';
import { RichTextFieldExample } from './RichTextFieldExample';
import { SearchFieldExample } from './SearchFieldExample';
import { SelectExample } from './SelectExample';
import { SentenceContextExample } from './SentenceContextExample';
import { SentenceExample } from './SentenceExample';
import { SentencePickExample } from './SentencePickExample';
import { SignatureFieldExample } from './SignatureFieldExample';
import { TagsFieldExample } from './TagsFieldExample';
import { TextFieldExample } from './TextFieldExample';
import { TokenSearchExample } from './TokenSearchExample';
import { UnitFieldExample } from './UnitFieldExample';
import { UseRichTextExample } from './UseRichTextExample';
import { UsernameFieldExample } from './UsernameFieldExample';
import { VoiceFieldExample } from './VoiceFieldExample';

const examples: Readonly<Record<string, FC>> = {
  TextField: TextFieldExample,
  PasswordField: PasswordFieldExample,
  Select: SelectExample,
  SearchField: SearchFieldExample,
  PhoneField: PhoneFieldExample,
  CodeField: CodeFieldExample,
  UsernameField: UsernameFieldExample,
  TagsField: TagsFieldExample,
  AddressField: AddressFieldExample,
  MoneyField: MoneyFieldExample,
  AmountPad: AmountPadExample,
  CardField: CardFieldExample,
  IbanField: IbanFieldExample,
  ExchangeField: ExchangeFieldExample,
  UnitField: UnitFieldExample,
  CouponField: CouponFieldExample,
  PinPad: PinPadExample,
  FileField: FileFieldExample,
  CropField: CropFieldExample,
  SignatureField: SignatureFieldExample,
  VoiceField: VoiceFieldExample,
  Composer: ComposerExample,
  MentionField: MentionFieldExample,
  TokenSearch: TokenSearchExample,
  RecentSearches: RecentSearchesExample,
  RichTextField: RichTextFieldExample,
  useRichText: UseRichTextExample,
  FormatBar: FormatBarExample,
  RichText: RichTextExample,
  Sentence: SentenceExample,
  SentencePick: SentencePickExample,
  SentenceContext: SentenceContextExample,
};

export { examples };
