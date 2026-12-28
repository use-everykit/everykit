import { type CatalogGroup } from './types';

const navigation: CatalogGroup = {
  slug: 'navigation',
  title: 'Navigation',
  icon: 'compass',
  summary: 'Headers, tab bars, tabs, side menus, steps and page numbers.',
  entries: {
    Header: {
      summary: 'The bar at the top of a screen, with a back button, a title and icon buttons.',
      keywords: 'app bar top navbar toolbar back button',
    },
    LargeHeader: {
      summary: 'A large page title with room for an avatar or a button beside it.',
      keywords: 'large title page heading ios home screen',
    },
    ScrollHeader: {
      summary: 'A header that takes over the large title of the page once you scroll past it.',
      keywords: 'collapsing sticky header large title app bar',
    },
    ScrollTitle: {
      summary: 'The large title at the start of a list, which moves up into the `ScrollHeader`.',
      keywords: 'large title collapsing header list heading',
    },
    useHeaderScroll: {
      summary: 'Follows the scrolling of a list, so that its header can fill and show the title.',
      keywords: 'scroll position hook collapsing sticky header flatlist',
    },
    SearchHeader: {
      summary: 'A search bar for the top of a screen, with chips that narrow down where to look.',
      keywords: 'search bar field scope filter chips',
    },
    SelectionHeader: {
      summary: 'A list title that turns into a bar with actions while items are selected.',
      keywords: 'multi select contextual action bar bulk edit',
    },
    ProfileHeader: {
      summary: 'The top of a profile page: cover, avatar, name, buttons and numbers to press.',
      keywords: 'user profile cover avatar followers bio',
    },
    TabBar: {
      summary:
        'The tab bar at the bottom of an app, or at the side on a tablet. Tabs can have badges.',
      keywords: 'bottom navigation tabs navigation rail badge fab',
    },
    Tabs: {
      summary: 'Tabs above a panel, for switching between parts of the same page.',
      keywords: 'tablist tab panel sections switch views',
    },
    SideMenu: {
      summary: 'A navigation drawer that slides in from the side with the main pages of an app.',
      keywords: 'drawer sidebar hamburger menu navigation offcanvas',
    },
    Breadcrumb: {
      summary: 'Shows the path to the current folder or page, and leads back to each level.',
      keywords: 'breadcrumbs path trail folder hierarchy',
    },
    Pager: {
      summary: 'Pagination with buttons for one page back or on, and a menu with all page numbers.',
      keywords: 'pagination page numbers next previous table',
    },
    PageDots: {
      summary: 'A row of dots that shows which slide or picture of a carousel is open.',
      keywords: 'carousel indicator pagination dots slides onboarding',
    },
    Steps: {
      summary: 'Progress through a form with several steps, such as a checkout.',
      keywords: 'stepper wizard progress checkout multi step form',
    },
    WelcomeSlides: {
      summary: 'Onboarding slides for the first start of an app, with a way to skip them.',
      keywords: 'onboarding intro walkthrough carousel first launch',
    },
    IndexedList: {
      summary: 'A contact list sorted from A to Z, with letters at the side to jump to.',
      keywords: 'alphabet az index section list contacts fast scroll',
    },
    AccountSwitcher: {
      summary: 'A list of accounts to switch between, with a row for adding another one.',
      keywords: 'multiple accounts profile switch user workspace',
    },
    KeyboardBar: {
      summary:
        'A bar above the keyboard with buttons for the previous and the next field, and done.',
      keywords: 'keyboard accessory view toolbar input next previous',
    },
  },
};

export { navigation };
