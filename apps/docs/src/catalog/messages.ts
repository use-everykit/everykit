import { type CatalogGroup } from './types';

const messages: CatalogGroup = {
  slug: 'messages',
  title: 'Messages',
  icon: 'bell',
  summary: 'Empty pages, errors, loading, success and the other things an app has to tell.',
  entries: {
    Empty: {
      summary:
        'An empty state for a list or page with nothing in it, and a button to add the first item.',
      keywords: 'empty state blank placeholder no data',
    },
    NothingFound: {
      summary: 'What a search shows without results, with other words to try as buttons.',
      keywords: 'no results empty search suggestions state',
    },
    ErrorView: {
      summary: 'An error message with a button to try again and a code for the help desk.',
      keywords: 'error state failure retry fallback boundary',
    },
    LoadFailed: {
      summary: 'One row in a list that did not load, with a button to load only that part again.',
      keywords: 'error retry partial failure inline row',
    },
    Placeholder: {
      summary: 'A loading skeleton: gray rows in the shape of a list until the real one is there.',
      keywords: 'skeleton loader shimmer loading placeholder list',
    },
    OfflineBar: {
      summary: 'A bar that says there is no internet connection, with a button to check again.',
      keywords: 'offline banner no internet network connection',
    },
    Freshness: {
      summary: 'Says how old the content is, with a button to refresh it when it may be outdated.',
      keywords: 'last updated stale cache refresh timestamp',
    },
    ListEnd: {
      summary: 'Marks the end of a long or endless list, with a way back to the top.',
      keywords: 'end of list infinite scroll footer caught up',
    },
    SuccessPage: {
      summary: 'A confirmation page after a booking or an order, with the facts people need next.',
      keywords: 'success confirmation order complete thank you booking',
    },
    MessagePage: {
      summary:
        'A picture, a title, a text and two buttons, for messages that have no component here.',
      keywords: 'full screen message status page result layout',
    },
    PaymentFailed: {
      summary: 'Tells people that a payment did not go through and offers other ways to pay.',
      keywords: 'payment declined error card checkout retry',
    },
    PermissionPrompt: {
      summary: 'Explains why the app needs a permission before the system asks for it.',
      keywords: 'permission request notifications camera location priming',
    },
    PermissionBlocked: {
      summary: 'Shows how to turn a permission on again in the settings after it was denied.',
      keywords: 'permission denied settings camera microphone location',
    },
    PlacePrompt: {
      summary:
        'Asks for the location and takes a town or postcode from people who do not share it.',
      keywords: 'location permission gps postcode zip city',
    },
    SessionEnded: {
      summary: 'Asks people to sign in again after their session expired, and says what was kept.',
      keywords: 'session expired timeout logged out login',
    },
    DeviceList: {
      summary: 'The devices an account is signed in on, with a button to sign out each of them.',
      keywords: 'active sessions devices security sign out logout',
    },
    DataChoices: {
      summary:
        'Privacy settings with a switch for each use of data. `Consent` is shorter, to ask once.',
      keywords: 'privacy settings gdpr consent tracking cookies',
    },
    TypeToConfirm: {
      summary:
        'Deletes something for good only after people type a word, such as the name of a project.',
      keywords: 'delete account confirmation destructive danger zone',
    },
    StorageFull: {
      summary:
        'Lists what takes up space when a device is full, and what is gained by deleting it.',
      keywords: 'storage full cleanup free space delete',
    },
    Outbox: {
      summary: 'What was made offline and still waits to be sent, with a way to remove each item.',
      keywords: 'offline queue pending sync unsent upload',
    },
    BackgroundJob: {
      summary:
        'Progress of a long task such as an export or upload, with buttons to pause and cancel.',
      keywords: 'progress upload export task pause cancel',
    },
    Conflict: {
      summary:
        'Two versions of the same item side by side, to choose which one to keep after a sync.',
      keywords: 'merge conflict sync version resolve duplicate',
    },
    UndoHistory: {
      summary: 'A list of changes in an editor to step back through, with undo and redo buttons.',
      keywords: 'undo redo history versions changes editor',
    },
    LimitReached: {
      summary: 'Says that the free plan is used up, and offers an upgrade or a way to make room.',
      keywords: 'paywall upgrade quota free plan limit',
    },
    TrialNotice: {
      summary: 'How many days of a free trial are left, and what it costs after that.',
      keywords: 'free trial subscription expiring days left',
    },
    TryAgainLater: {
      summary: 'A countdown after too many attempts. The button works again when the time is up.',
      keywords: 'rate limit too many attempts lockout countdown',
    },
    RatePrompt: {
      summary: 'Asks for stars first. Happy people go to the store, the others can write to you.',
      keywords: 'app review rating prompt feedback store',
    },
    UpdateNeeded: {
      summary: 'Asks people to update the app when their version is too old to go on working.',
      keywords: 'force update app version upgrade required',
    },
    Maintenance: {
      summary: 'A page for planned downtime, with the steps of the work and when it will be over.',
      keywords: 'maintenance mode downtime outage status page',
    },
  },
};

export { messages };
