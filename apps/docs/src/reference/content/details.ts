import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  Card: {
    notes: [
      'Inside a `Group`, cards sit close together and only the outer corners are round.',
      'A card cannot be pressed. Put a `Button` in it, or use a `ListItem`.',
    ],
    related: ['Group', 'ListItem', 'Facts'],
    props: { children: 'What is in the card. There are 10 points between the children.' },
  },
  ListItem: {
    notes: [
      'Without `onPress` it is plain text, and screen readers do not call it a button.',
      'Put items into a `Group` to join them into one list.',
    ],
    related: ['Group', 'SwipeRow', 'IndexedList', 'Avatar'],
    props: { detail: 'A second line in smaller, muted text.', title: 'The first line of the row.' },
  },
  Avatar: {
    notes: [
      'The initials come from the first and the last word of the name.',
      'Screen readers read the name and the status.',
    ],
    related: ['AvatarGroup', 'ContactCard', 'ListItem'],
    props: {
      name: 'Read aloud, and turned into initials when there is no photo.',
      status: 'Adds a dot in the `good` color for online, or the `warn` color for away.',
    },
  },
  AvatarGroup: {
    notes: [
      'The ring around each photo has the color of the page, also when the group is on a `Card`.',
    ],
    related: ['Avatar', 'Chat', 'ContactCard'],
    props: { people: 'Everyone in the group. The first ones are shown.' },
  },
  Badge: {
    notes: ['It also shows a zero. Leave it out when there is nothing to count.'],
    related: ['TabBar', 'Tag', 'ListItem'],
    props: { count: 'The number to show.' },
  },
  Tag: {
    notes: ['It cannot be pressed. Use `Chips` for filters and `TagsField` for tags people add.'],
    related: ['Chips', 'Badge', 'TagsField'],
    props: {
      children: 'One or two words.',
      tone: 'The color, by what it means. `neutral` unless set.',
    },
  },
  Facts: {
    notes: [
      'A value goes below its name when they do not fit next to each other.',
      'Screen readers read a name and its value together.',
    ],
    related: ['Table', 'Stats', 'Card'],
    props: { items: 'The names and their values. Each name may be there only once.' },
  },
  Stats: {
    notes: ['The values are text, so format numbers and units in your app.'],
    related: ['Facts', 'SmallMultiples', 'GoalRings'],
  },
  Table: {
    notes: [
      'It sorts the rows itself. Your app only keeps `sort` in its state.',
      'The first press on a title sorts from low to high, the second one turns it around.',
      'It has room for about four columns on a phone. Use a `StickyTable` for more.',
    ],
    related: ['StickyTable', 'Facts', 'Standings'],
    props: {
      label: 'Names the table for screen readers. It is not visible.',
      columns: 'The title of each column and how to read its value from a row.',
      rows: 'Your data, one object for each row.',
      sort: 'The column it is sorted by, and which way. Unsorted when left out.',
    },
  },
  StickyTable: {
    notes: [
      'It does not sort. Hand over the rows in the order they should have.',
      'Screen readers hear the name of the row and the column with each value.',
    ],
    related: ['Table', 'SetTable', 'Gantt'],
    props: {
      label: 'Names the table for screen readers. It is not visible.',
      rows: 'Your data, one object for each row.',
    },
  },
  Checklist: {
    notes: ['The items stay in their order when they are ticked off.'],
    related: ['Checkbox', 'WatchTasks', 'BoardColumn'],
    props: {
      label: 'Names the list for screen readers. It is not visible.',
      items: 'What there is to do, each with a `value` of its own.',
      onChange: 'Gets the values that are ticked off now.',
    },
  },
  FoldOut: {
    notes: [
      'Several can be open at once. To allow only one, keep the last value in `onChange`.',
      'The answers are plain text.',
    ],
    related: ['FaqSearch', 'FileTree', 'Card'],
    props: {
      items: 'The titles and the text below each.',
      onChange: 'Gets the values of all items that are open now.',
    },
  },
  FileTree: {
    notes: ['A press on a folder opens it. Only files can be selected.'],
    related: ['FoldOut', 'Breadcrumb', 'FileField'],
    props: {
      label: 'Names the tree for screen readers. It is not visible.',
      nodes: 'The files and folders at the top. Folders hold theirs in `children`.',
      onOpenChange: 'Gets the ids of all folders that are open now.',
      onChange: 'Gets the id of the file that was pressed.',
    },
  },
  Timeline: {
    notes: [
      'Screen readers hear with each step if it is done, in progress or still to come.',
      'If `current` is not the id of a step, none of them counts as done.',
    ],
    related: ['Steps', 'ParcelMap', 'Itinerary'],
    props: { steps: 'The steps, with the first one at the top.' },
  },
  ChangeLog: {
    notes: ['The date is written in the language of the app.'],
    related: ['WhatIsNew', 'UpdateNeeded', 'Timeline'],
    props: { releases: 'The versions, with the latest first.' },
  },
  CodeBlock: {
    notes: [
      'It has no colors for the syntax.',
      'Long lines scroll sideways. The code stays left to right in Arabic and Hebrew apps.',
      'It does not touch the clipboard. Copy the text in `onCopy`, for example with `expo-clipboard`.',
    ],
    related: ['Card', 'RichText'],
    props: {
      code: 'The code, with its line breaks and indents.',
      onCopy: 'Runs when the copy button is pressed. Without it there is no button.',
    },
  },
  SwipeRow: {
    notes: [
      'The button at the end of the row opens the actions too, for people who cannot swipe.',
      'Keep the id of the open row in your state, and only one is open at a time.',
      'In Arabic and Hebrew apps the swipe goes the other way.',
    ],
    related: ['ListItem', 'ContextMenu', 'UndoHistory'],
    props: {
      actions: 'The buttons behind the row, such as archive and delete.',
      open: 'Whether the actions show.',
    },
  },
  PhotoGrid: {
    notes: ['A press on the last photo gets the id of that photo, also when it shows a count.'],
    related: ['Album', 'TaggedPhoto', 'LightImage'],
    props: { onPressPhoto: 'Gets the id of the photo that was pressed.' },
  },
  LinkPreview: {
    notes: ['It does not load the page. Get the title and the picture on your server.'],
    related: ['Link', 'Message', 'Card'],
    props: {
      url: 'The full address. Only the name of the site shows.',
      title: 'The title of the page.',
      detail: 'A line about the page.',
      onPress: 'Runs when the card is pressed. Open the address here.',
    },
  },
  PullQuote: {
    notes: ['It adds no quotation marks. Write them in the text if you want them.'],
    related: ['Text', 'Review'],
    props: { children: 'The quote.' },
  },
  Chat: {
    notes: [
      'Messages that one person sent after each other are joined into one block.',
      'It does not scroll. Put it into a `ScrollView` and start at the end.',
      'It renders all messages, so load older ones in steps.',
    ],
    related: ['Message', 'Composer', 'ChatPoll'],
    props: {
      onRetry: 'Gets the id of a failed message when it is pressed.',
      onReact: 'Gets the id of the message and of the reaction that was pressed.',
    },
  },
  Message: {
    notes: ['A `Chat` renders these for you. Use one alone for a preview or a list of your own.'],
    related: ['Chat', 'Composer', 'Reactions'],
    props: {
      children: 'The text of the message.',
      state: 'How far the message got. It shows below the bubble.',
      onRetry: 'Runs when a message that failed is pressed.',
      reactions: 'The reactions below the bubble, with their counts.',
      onReact: 'Gets the id of the reaction that was pressed.',
      last: 'Whether it ends a run of messages by one person.',
      maxWidth: 'How wide the bubble can get, 82% unless set.',
    },
  },
  ChatPoll: {
    notes: [
      'A second press on the chosen option takes the vote back.',
      'It does not count. Add the vote of the current user to `votes` in your data.',
    ],
    related: ['Chat', 'RadioGroup', 'CategoryBars'],
    props: {
      question: 'What people vote on.',
      options: 'The answers and their votes.',
      value: 'What the current user voted for, or undefined.',
    },
  },
  CommentThread: {
    notes: ['The reply field opens below the comment and has the focus right away.'],
    related: ['MentionField', 'Chat', 'Review'],
    props: {
      comments: 'The comments, each with its answers in `replies`.',
      onReply: 'Gets the id of the comment that was answered and the text. Add it to `comments`.',
    },
  },
  NotificationList: {
    notes: ['The button to mark everything as read goes away when nothing is unread.'],
    related: ['ListItem', 'Badge', 'QuietHours'],
    props: {
      items: 'The notifications, with the latest first.',
      onPress: 'Gets the id of the item that was pressed. Mark it as read here.',
      onReadAll: 'Runs when people mark everything as read.',
    },
  },
  StoryRow: {
    notes: ['The ring has one piece for each story. Pieces that were seen are thin.'],
    related: ['Avatar', 'WelcomeSlides', 'Album'],
    props: {
      people: 'Whose stories there are, in the order to show them.',
      onPress: 'Gets the id of the person that was pressed.',
    },
  },
  ContactCard: {
    notes: ['The buttons only have icons. Screen readers read their `label`.'],
    related: ['Avatar', 'ListItem', 'ProfileHeader'],
    props: {
      person: 'The name, and a photo if there is one.',
      actions: 'The buttons below the name, such as call and message.',
    },
  },
  Product: {
    notes: [
      'It fills the width it gets. Put two into a row for a shop page.',
      'Screen readers hear the old price as "Was $24".',
    ],
    related: ['BuyButton', 'VariantGrid', 'PriceHistory'],
    props: { name: 'What it is called.', price: 'What it costs now.' },
  },
  Review: {
    notes: ['The rating is written out, such as "4 of 5". There are no star icons.'],
    related: ['Rating', 'RatingBreakdown', 'RatePrompt'],
    props: {
      author: 'Who wrote it.',
      stars: 'How many stars they gave.',
      max: 'The most stars there are, 5 unless set.',
      children: 'The text of the review.',
    },
  },
  PlaceCard: {
    notes: ['It draws no map. Pass a picture or the view of your map library.'],
    related: ['OpeningHours', 'AddressField', 'ParcelMap'],
    props: {
      name: 'What the place is called.',
      onDirections: 'Runs when the button for directions is pressed. Open the maps app here.',
    },
  },
  PlanCard: {
    notes: ['It does not sell anything. Start the purchase of the app store in `onChoose`.'],
    related: ['PlanCompare', 'TrialNotice', 'LimitReached'],
    props: {
      name: 'What the plan is called.',
      price: 'What it costs for one `period`.',
      includes: 'What people get, one line each.',
      onChoose: 'Runs when the button is pressed.',
      disabled: 'Turns the button off, such as for the plan people have.',
    },
  },
  PlanCompare: {
    notes: [
      'True shows as a check mark and false as a cross.',
      'On the web the arrow keys choose another plan.',
    ],
    related: ['PlanCard', 'TrialNotice', 'Table'],
    props: {
      label: 'Names the choice for screen readers. It is not visible.',
      features: 'What to compare, with a value for every plan.',
      value: 'The plan that is chosen.',
    },
  },
  Receipt: {
    notes: ['It does not add up the lines. Pass the total that your server worked out.'],
    related: ['Invoice', 'BuyButton', 'CouponField'],
    props: { lines: 'What was bought. Fees and discounts are lines too.', total: 'What to pay.' },
  },
  Invoice: {
    notes: ['The due date only shows while there is an `onPay`.'],
    related: ['Receipt', 'TransactionList', 'PaymentFailed'],
    props: {
      number: 'The number of the invoice.',
      status: 'The tag at the top, such as "Open" or "Paid".',
      total: 'What to pay, with taxes.',
      onDownload: 'Runs when the download button is pressed.',
    },
  },
  BalanceHeader: {
    notes: [
      'Hiding covers the balance and the pockets. Pass the same state to other amounts on the page yourself.',
    ],
    related: ['TransactionList', 'AmountPad', 'SavingsGoal'],
    props: {
      title: 'The name of the account.',
      amount: 'What is in the account.',
      hidden: 'Whether the amounts are covered.',
      onHiddenChange: 'Runs when the eye is pressed.',
      actions: 'Buttons below the balance, such as send and add.',
    },
  },
  TransactionList: {
    notes: [
      'It groups the payments by day itself and puts the latest day first.',
      'Within a day they keep the order of `items`.',
    ],
    related: ['BalanceHeader', 'CategoryBars', 'Receipt'],
    props: {
      items: 'The payments, in any order of days.',
      onPress: 'Gets the id of the payment that was pressed.',
    },
  },
  Leaderboard: {
    notes: [
      'It sorts the players by score itself.',
      'Players between the best ones and the current user are left out, and a gap shows where.',
    ],
    related: ['Standings', 'Bracket', 'BadgeShelf'],
    props: { players: 'Everyone in the ranking, in any order.' },
  },
  BadgeShelf: {
    notes: ['On the web the arrow keys choose another badge.'],
    related: ['Streak', 'StampCard', 'Leaderboard'],
    props: {
      label: 'Names the badges for screen readers. It is not visible.',
      badges: 'The badges in the order to show them, earned or not.',
    },
  },
  StampCard: {
    notes: ['There are five stamps in a row, and the last one is the gift.'],
    related: ['Streak', 'GiftCard', 'BadgeShelf'],
    props: {
      title: 'The name of the shop or the card.',
      icon: 'The [icon](/guides/icons) on each stamp.',
      stamps: 'How many stamps there are so far.',
      goal: 'How many stamps fill the card, 10 unless set.',
    },
  },
  Streak: {
    notes: ['It counts nothing. Work out the days in your app, with the time zone of the user.'],
    related: ['HabitWeek', 'ActivityGrid', 'BadgeShelf'],
    props: {
      count: 'How many days in a row.',
      week: 'The days of this week and whether each one is done.',
      note: 'A line below the week, such as what is left to do today.',
    },
  },
};

export { details };
