import { type FC } from 'react';

import { AvatarExample } from './AvatarExample';
import { AvatarGroupExample } from './AvatarGroupExample';
import { BadgeExample } from './BadgeExample';
import { BadgeShelfExample } from './BadgeShelfExample';
import { BalanceHeaderExample } from './BalanceHeaderExample';
import { CardExample } from './CardExample';
import { ChangeLogExample } from './ChangeLogExample';
import { ChatExample } from './ChatExample';
import { ChatPollExample } from './ChatPollExample';
import { ChecklistExample } from './ChecklistExample';
import { CodeBlockExample } from './CodeBlockExample';
import { CommentThreadExample } from './CommentThreadExample';
import { ContactCardExample } from './ContactCardExample';
import { FactsExample } from './FactsExample';
import { FileTreeExample } from './FileTreeExample';
import { FoldOutExample } from './FoldOutExample';
import { InvoiceExample } from './InvoiceExample';
import { LeaderboardExample } from './LeaderboardExample';
import { LinkPreviewExample } from './LinkPreviewExample';
import { ListItemExample } from './ListItemExample';
import { MessageExample } from './MessageExample';
import { NotificationListExample } from './NotificationListExample';
import { PhotoGridExample } from './PhotoGridExample';
import { PlaceCardExample } from './PlaceCardExample';
import { PlanCardExample } from './PlanCardExample';
import { PlanCompareExample } from './PlanCompareExample';
import { ProductExample } from './ProductExample';
import { PullQuoteExample } from './PullQuoteExample';
import { ReceiptExample } from './ReceiptExample';
import { ReviewExample } from './ReviewExample';
import { StampCardExample } from './StampCardExample';
import { StatsExample } from './StatsExample';
import { StickyTableExample } from './StickyTableExample';
import { StoryRowExample } from './StoryRowExample';
import { StreakExample } from './StreakExample';
import { SwipeRowExample } from './SwipeRowExample';
import { TableExample } from './TableExample';
import { TagExample } from './TagExample';
import { TimelineExample } from './TimelineExample';
import { TransactionListExample } from './TransactionListExample';

const examples: Readonly<Record<string, FC>> = {
  Card: CardExample,
  ListItem: ListItemExample,
  Avatar: AvatarExample,
  AvatarGroup: AvatarGroupExample,
  Badge: BadgeExample,
  Tag: TagExample,
  Facts: FactsExample,
  Stats: StatsExample,
  Table: TableExample,
  StickyTable: StickyTableExample,
  Checklist: ChecklistExample,
  FoldOut: FoldOutExample,
  FileTree: FileTreeExample,
  Timeline: TimelineExample,
  ChangeLog: ChangeLogExample,
  CodeBlock: CodeBlockExample,
  SwipeRow: SwipeRowExample,
  PhotoGrid: PhotoGridExample,
  LinkPreview: LinkPreviewExample,
  PullQuote: PullQuoteExample,
  Chat: ChatExample,
  Message: MessageExample,
  ChatPoll: ChatPollExample,
  CommentThread: CommentThreadExample,
  NotificationList: NotificationListExample,
  StoryRow: StoryRowExample,
  ContactCard: ContactCardExample,
  Product: ProductExample,
  Review: ReviewExample,
  PlaceCard: PlaceCardExample,
  PlanCard: PlanCardExample,
  PlanCompare: PlanCompareExample,
  Receipt: ReceiptExample,
  Invoice: InvoiceExample,
  BalanceHeader: BalanceHeaderExample,
  TransactionList: TransactionListExample,
  Leaderboard: LeaderboardExample,
  BadgeShelf: BadgeShelfExample,
  StampCard: StampCardExample,
  Streak: StreakExample,
};

export { examples };
