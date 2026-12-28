import { type CatalogGroup } from './types';

const content: CatalogGroup = {
  slug: 'content',
  title: 'Content',
  icon: 'note',
  summary: 'Cards, lists, tables, chats, people and money, ready to fill with data.',
  entries: {
    Card: {
      summary: 'A container with padding and rounded corners that keeps things together.',
      keywords: 'panel box container surface tile',
    },
    ListItem: {
      summary: 'A list row with an icon or avatar, a title, a detail and something at the end.',
      keywords: 'list row cell table view item settings',
    },
    Avatar: {
      summary: 'A round profile picture. It shows the initials when there is no photo.',
      keywords: 'profile picture user photo initials online status',
    },
    AvatarGroup: {
      summary: 'Overlapping avatars for the people in a team or a chat, with a count of the rest.',
      keywords: 'avatar stack facepile overlapping users members',
    },
    Badge: {
      summary: 'A red number for unread messages or open tasks, at the end of a row or a tab.',
      keywords: 'notification count unread counter bubble',
    },
    Tag: {
      summary: 'A short colored label for a status, such as "Paid", "Late" or "New".',
      keywords: 'label status pill chip badge',
    },
    Facts: {
      summary: 'A list of names and values, for the details of an order, a trip or a product.',
      keywords: 'description list key value details specs properties',
    },
    Stats: {
      summary: 'Two or three key figures side by side, each with a label below it.',
      keywords: 'statistics kpi metrics numbers dashboard tiles',
    },
    Table: {
      summary: 'A data table that sorts by any column when its title is pressed.',
      keywords: 'data table grid sort columns rows',
    },
    StickyTable: {
      summary: 'A wide table that scrolls sideways while its first column stays in place.',
      keywords: 'frozen column fixed pinned horizontal scroll data grid',
    },
    Checklist: {
      summary: 'A to-do list with checkboxes that strikes through what is done.',
      keywords: 'todo list tasks checkbox steps recipe',
    },
    FoldOut: {
      summary: 'An accordion of titles that open to show their text, for an FAQ or long details.',
      keywords: 'accordion collapse expand disclosure faq collapsible',
    },
    FileTree: {
      summary:
        'A tree view of folders and files. Folders open and close, and one file is selected.',
      keywords: 'tree view folder explorer directory nested hierarchy',
    },
    Timeline: {
      summary:
        'The steps of an order or a request from top to bottom, with the current one marked.',
      keywords: 'order tracking progress steps vertical stepper history',
    },
    ChangeLog: {
      summary: 'Release notes by version, with a label for what is new, better or fixed.',
      keywords: 'changelog release notes versions updates history',
    },
    CodeBlock: {
      summary: 'A block of code with a file name, highlighted lines and a copy button.',
      keywords: 'code snippet source copy monospace highlight',
    },
    SwipeRow: {
      summary: 'A list row that shows actions such as archive or delete after a swipe.',
      keywords: 'swipeable swipe to delete list actions gesture',
    },
    PhotoGrid: {
      summary:
        'A preview of an album with one large photo, two small ones and a count of the rest.',
      keywords: 'gallery image collage album pictures mosaic',
    },
    LinkPreview: {
      summary: 'A card for a shared link with the title, the picture and the name of the site.',
      keywords: 'url unfurl open graph rich link card',
    },
    PullQuote: {
      summary: 'A quote in large type between the paragraphs of an article, with its author.',
      keywords: 'blockquote quote testimonial citation article',
    },
    Chat: {
      summary: 'A chat conversation with days, unread messages, replies and reactions.',
      keywords: 'messages conversation messenger bubbles group chat',
    },
    Message: {
      summary: 'One chat bubble, with an optional quote, reactions and the delivery status.',
      keywords: 'chat bubble text message reply reaction read receipt',
    },
    ChatPoll: {
      summary: 'A poll with one vote per person that shows the results as bars.',
      keywords: 'poll vote survey question results group',
    },
    CommentThread: {
      summary: 'Nested comments with a reply field that opens below the comment.',
      keywords: 'comments replies discussion nested thread forum',
    },
    NotificationList: {
      summary: 'A notification center with a dot on unread items and a button to read them all.',
      keywords: 'notifications inbox activity feed unread alerts',
    },
    StoryRow: {
      summary: 'A row of story circles. The ring shows how many stories are new.',
      keywords: 'stories avatars ring social status highlights',
    },
    ContactCard: {
      summary: 'A contact page for one person, with buttons to call or write and their details.',
      keywords: 'profile person phone address book vcard',
    },
    Product: {
      summary: 'A product tile for a shop, with a picture, a price and the price before the sale.',
      keywords: 'shop item ecommerce store price sale card',
    },
    Review: {
      summary: 'A customer review with the name, the rating, the date and the text.',
      keywords: 'rating stars testimonial feedback customer opinion',
    },
    PlaceCard: {
      summary: 'A place with a map, its distance and opening hours, and a button for directions.',
      keywords: 'map location store address directions poi',
    },
    PlanCard: {
      summary: 'A pricing card for a subscription, with the price, what it includes and a button.',
      keywords: 'pricing subscription paywall plan tier',
    },
    PlanCompare: {
      summary: 'A pricing table that compares two or three plans feature by feature.',
      keywords: 'pricing table compare plans subscription tiers features',
    },
    Receipt: {
      summary: 'The lines of an order with the total below, for a cart or a checkout.',
      keywords: 'order summary cart total bill checkout',
    },
    Invoice: {
      summary:
        'An invoice with a status, the lines, the due date and buttons to pay or download it.',
      keywords: 'bill payment due pdf billing',
    },
    BalanceHeader: {
      summary:
        'The account balance at the top of a banking app, with a button to hide the amounts.',
      keywords: 'bank account wallet balance hide amount fintech',
    },
    TransactionList: {
      summary: 'Payments grouped by day, with the total of each day and income in green.',
      keywords: 'transactions payments bank history expenses statement',
    },
    Leaderboard: {
      summary: 'A ranking with the best players and the places right around the current user.',
      keywords: 'ranking scoreboard high scores game points',
    },
    BadgeShelf: {
      summary:
        'Achievement badges, earned and still to earn, with an explanation of the chosen one.',
      keywords: 'achievements awards gamification trophies rewards',
    },
    StampCard: {
      summary: 'A loyalty card that fills with stamps and ends with a gift.',
      keywords: 'loyalty card punch card rewards coffee points',
    },
    Streak: {
      summary:
        'A count of days in a row with the current week below, for habits and learning apps.',
      keywords: 'streak counter habit tracker daily goal gamification',
    },
  },
};

export { content };
