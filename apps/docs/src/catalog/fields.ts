import { type CatalogGroup } from './types';

const fields: CatalogGroup = {
  slug: 'fields',
  title: 'Fields',
  icon: 'text-size',
  summary: 'Text, money, phone, card, code and file fields, with labels, hints and errors.',
  entries: {
    TextField: {
      summary: 'A text input with a label, a hint and an error message, for one line or several.',
      keywords: 'input textinput textarea multiline form email',
    },
    PasswordField: {
      summary:
        'A password input that can show what was typed, tick off rules and rate the strength.',
      keywords: 'secure input show hide password strength meter',
    },
    Select: {
      summary: 'A dropdown that opens its options in a bottom sheet, with a search for long lists.',
      keywords: 'dropdown picker combobox option list choose',
    },
    SearchField: {
      summary: 'A search bar with a clear button that lists the results below while people type.',
      keywords: 'search bar autocomplete typeahead suggestions find',
    },
    PhoneField: {
      summary: 'A phone number input with a country code picker. It also takes pasted numbers.',
      keywords: 'phone number input country code dial telephone mobile',
    },
    CodeField: {
      summary: 'An OTP input for the code from a text message, with a box for each digit.',
      keywords: 'otp one-time code verification sms two-factor 2fa',
    },
    UsernameField: {
      summary: 'Says if a username is still free, and offers others when it is taken.',
      keywords: 'handle nickname availability check sign up account name',
    },
    TagsField: {
      summary: 'Turns typed words into tags that can be removed again, for topics or skills.',
      keywords: 'tag input chips multi value labels keywords',
    },
    AddressField: {
      summary: 'An address form that changes its fields and their order with the country.',
      keywords: 'shipping billing postal zip postcode street form',
    },
    MoneyField: {
      summary: 'An amount input with the currency sign, for prices, budgets and transfers.',
      keywords: 'currency input price amount decimal number',
    },
    AmountPad: {
      summary: 'A number pad with a large amount above it, for sending money or a top-up.',
      keywords: 'numpad keypad numeric keyboard currency transfer payment',
    },
    CardField: {
      summary:
        'A credit card form for the number, the date and the security code, checked as people type.',
      keywords: 'credit card debit payment cvc cvv expiry checkout',
    },
    IbanField: {
      summary: 'A bank account input that groups the IBAN and checks its length and check digits.',
      keywords: 'iban bank account number sepa transfer payout',
    },
    ExchangeField: {
      summary: 'A currency converter with two amounts. Type in either one and the other follows.',
      keywords: 'currency converter exchange rate foreign money swap',
    },
    UnitField: {
      summary: 'Converts between two units as people type, such as miles and kilometers.',
      keywords: 'unit converter measurement metric imperial weight length',
    },
    CouponField: {
      summary:
        'Takes a discount code at the checkout, then shows what it gives and lets people remove it.',
      keywords: 'promo code voucher discount gift code checkout',
    },
    PinPad: {
      summary: 'A PIN screen with number keys and dots, and a button for the fingerprint or face.',
      keywords: 'passcode lock screen keypad biometrics face id unlock',
    },
    FileField: {
      summary: 'An upload field that lists the picked files with their size, progress or error.',
      keywords: 'file upload attachment document picker progress',
    },
    CropField: {
      summary:
        'An image cropper. Drag and pinch the photo behind a frame with the proportions you set.',
      keywords: 'image crop photo zoom pinch avatar editor',
    },
    SignatureField: {
      summary: 'A signature pad to sign with a finger or a mouse, or by typing a name.',
      keywords: 'signature pad sign draw e-signature handwriting canvas',
    },
    VoiceField: {
      summary: 'Shows dictated text with the sound level, and marks the words that need a check.',
      keywords: 'speech to text dictation voice input microphone transcription',
    },
    Composer: {
      summary: 'The message box of a chat. It grows with the text and holds attachments.',
      keywords: 'chat input message box send bar reply attachment',
    },
    MentionField: {
      summary: 'A text input that suggests people after an @, for comments and team chats.',
      keywords: 'mention at tag people autocomplete comment',
    },
    TokenSearch: {
      summary: 'A search bar that holds filters as tokens, such as "from Amara" or "has photo".',
      keywords: 'search filter tokens facets advanced query chips',
    },
    RecentSearches: {
      summary: 'A list of earlier searches to run again or remove, shown below a search field.',
      keywords: 'search history recent queries suggestions clear',
    },
    RichTextField: {
      summary: 'A rich text editor for bold, lists and headings, with a preview of the result.',
      keywords: 'rich text editor wysiwyg formatting notes markdown',
    },
    useRichText: {
      summary:
        'The hook behind the rich text editor. It holds the selection, the styles and the undo steps.',
      keywords: 'editor state hook undo redo formatting selection',
    },
    FormatBar: {
      summary:
        'The formatting toolbar of a `RichTextField`: bold, italic, lists, headings and undo.',
      keywords: 'editor toolbar bold italic underline text style buttons',
    },
    RichText: {
      summary: 'Displays formatted text that was written in a `RichTextField`, without an input.',
      keywords: 'formatted text renderer styled read only viewer',
    },
    Sentence: {
      summary: 'A small form written as a sentence, with the parts to change inside the text.',
      keywords: 'natural language form fill in the blank',
    },
    SentencePick: {
      summary: 'A choice inside a `Sentence` that reads as part of the text and opens a list.',
      keywords: 'inline select dropdown in text option',
    },
    SentenceContext: {
      summary:
        'A context with the style of the text around it, for buttons of your own inside a `Text`.',
      keywords: 'context inline button text style link inherit',
    },
  },
};

export { fields };
