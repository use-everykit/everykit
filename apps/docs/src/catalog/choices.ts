import { type CatalogGroup } from './types';

const choices: CatalogGroup = {
  slug: 'choices',
  title: 'Choices',
  icon: 'list-checks',
  summary: 'Checkboxes, switches, sliders, steppers and other ways to pick a value.',
  entries: {
    Checkbox: {
      summary:
        'A checkbox with a label and a line of detail. Can be half checked for a whole list.',
      keywords: 'check box tick indeterminate select all',
    },
    Switch: {
      summary: 'Turns a setting on or off right away. The whole row can be pressed.',
      keywords: 'toggle on off setting preference',
    },
    RadioGroup: {
      summary: 'Radio buttons in a list to choose one option, with room for a detail and a price.',
      keywords: 'radio button single choice select one option list',
    },
    Segments: {
      summary: 'A segmented control: two to five short options side by side, one of them chosen.',
      keywords: 'segmented control button group tabs toggle switcher',
    },
    Chips: {
      summary: 'Filter chips in rows that wrap. Any number of them can be on.',
      keywords: 'filter chip tags pills multi select',
    },
    Slider: {
      summary: 'Drag to choose a number on a line, with a unit and steps of any size.',
      keywords: 'range input drag number volume track',
    },
    RangeSlider: {
      summary: 'A slider with two thumbs for a lowest and a highest value, such as a price filter.',
      keywords: 'price range min max two thumb histogram',
    },
    StopSlider: {
      summary: 'A slider with a few named positions, for levels such as mild, medium and hot.',
      keywords: 'discrete slider steps levels marks named',
    },
    Stepper: {
      summary: 'Plus and minus buttons around a number, for small amounts and quantities.',
      keywords: 'counter quantity number input increment plus minus',
    },
    GuestPicker: {
      summary: 'Counts adults, children and pets for a booking, up to the number that fits.',
      keywords: 'guests passengers travelers rooms booking occupancy',
    },
    TipPicker: {
      summary: 'Choose a tip in percent and see the total, rounded up if people like.',
      keywords: 'tip calculator gratuity percent bill restaurant',
    },
    Rating: {
      summary: 'A star rating to give or to show, with parts of a star for an average.',
      keywords: 'stars review score feedback half star',
    },
    ScoreScale: {
      summary: 'A question answered with a number from 0 to 10, as in an NPS survey.',
      keywords: 'nps survey likelihood recommend score feedback',
    },
    AgreementScale: {
      summary: 'A Likert scale with five answers, from "not at all" to "completely".',
      keywords: 'likert survey questionnaire agree disagree',
    },
    MoodPicker: {
      summary: 'Five faces from rough to great, for a mood tracker or quick feedback.',
      keywords: 'mood tracker smiley emotion feedback faces',
    },
    Swatches: {
      summary: 'A color picker with a fixed list of colors, each with a name for screen readers.',
      keywords: 'color picker palette swatch colour',
    },
    ColorMixer: {
      summary: 'Mixes any color with three sliders and checks the contrast of text on it.',
      keywords: 'color picker hue lightness contrast wcag oklch',
    },
    SizePicker: {
      summary: 'Clothing or shoe sizes in a grid, with a message when a sold out size is back.',
      keywords: 'size selector clothes shoes sold out stock',
    },
    VariantGrid: {
      summary: 'Color and size of a product in one table that shows how many are left of each.',
      keywords: 'product variant options stock matrix color size',
    },
    SeatMap: {
      summary: 'Pick seats on a plan of a train, a bus or a plane. Taken seats cannot be chosen.',
      keywords: 'seat selection booking plane train cinema',
    },
    LanguagePicker: {
      summary:
        'A list of languages, each written in its own language with a translation next to it.',
      keywords: 'language selector locale i18n switcher',
    },
    TextSizePicker: {
      summary:
        'Three text sizes with a sample to read, for people who want larger text in the app.',
      keywords: 'font size accessibility large text scale',
    },
    PermissionGrid: {
      summary: 'A table of roles and actions to set who may do what in a team.',
      keywords: 'roles access rights matrix team admin',
    },
    Consent: {
      summary: 'Asks for consent to several things, such as cookies, each with its own checkbox.',
      keywords: 'cookie banner gdpr privacy tracking agree',
    },
    WishFilter: {
      summary: 'A filter where each option is wanted, ruled out or left open, such as ingredients.',
      keywords: 'include exclude filter three state preferences',
    },
    Ranking: {
      summary: 'Puts a list of options in order with buttons to move each one up or down.',
      keywords: 'rank reorder sort order priority vote',
    },
    Shares: {
      summary: 'Divides a budget or 100 percent between a few things. The total stays the same.',
      keywords: 'budget split allocation percent distribution portfolio',
    },
  },
};

export { choices };
