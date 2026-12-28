import { type CatalogGroup } from './types';

const actions: CatalogGroup = {
  slug: 'actions',
  title: 'Actions',
  icon: 'select',
  summary: 'Buttons, menus, links and everything else that runs something when it is pressed.',
  entries: {
    Button: {
      summary:
        'A button with text and an optional icon, in six variants, three sizes and a busy state.',
      keywords: 'press tap submit cta primary secondary loading',
    },
    IconButton: {
      summary:
        'A button with only an icon, for toolbars and headers. Screen readers read its label.',
      keywords: 'icon only button toolbar action round',
    },
    Link: {
      summary:
        'An underlined link inside a text. Opens a web address or goes to a screen of the app.',
      keywords: 'anchor hyperlink url href open browser',
    },
    Menu: {
      summary:
        'A dropdown menu that opens from any button, with icons, a selected row and submenus.',
      keywords: 'dropdown popup popover options submenu overflow',
    },
    SplitButton: {
      summary:
        'A button for the usual action, with an arrow that opens a menu of other ways to do it.',
      keywords: 'dropdown button options arrow combo action',
    },
    FloatingButton: {
      summary: 'The main action of a screen, floating in the bottom corner over the content.',
      keywords: 'fab floating action button compose add',
    },
    Toolbar: {
      summary: 'A row of icon buttons. Those that do not fit move into a menu behind "more".',
      keywords: 'action bar icon buttons overflow more tools',
    },
    ProgressButton: {
      summary: 'A button that fills up while a download or an upload runs, and can pause it.',
      keywords: 'download upload loading pause resume percent',
    },
    HoldButton: {
      summary:
        'A button that has to be held down until it is full, so nobody deletes something by accident.',
      keywords: 'long press hold to confirm delete destructive',
    },
    AskButton: {
      summary: 'A button that asks for confirmation in its own place, without opening a dialog.',
      keywords: 'inline confirm confirmation delete cancel sure',
    },
    BuyButton: {
      summary: 'A checkout button with the price in it, and a quantity counter if you want one.',
      keywords: 'purchase price checkout order quantity shop',
    },
    AddStepper: {
      summary: 'An add to cart button that turns into a quantity stepper after the first press.',
      keywords: 'add to cart basket quantity counter shop',
    },
    FollowButton: {
      summary:
        'Follow and unfollow someone, ask to follow a private account, or get notifications.',
      keywords: 'subscribe unfollow request social bell notifications',
    },
    Reactions: {
      summary: 'Reactions with their counts, such as a like or a heart. Press one to add your own.',
      keywords: 'like emoji react heart upvote social',
    },
    SignIn: {
      summary: 'The sign-in buttons of a login screen: email, phone, passkey or another account.',
      keywords: 'login auth social sign up passkey',
    },
  },
};

export { actions };
