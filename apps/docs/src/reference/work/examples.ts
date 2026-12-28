import { type FC } from 'react';

import { BillSplitExample } from './BillSplitExample';
import { BoardColumnExample } from './BoardColumnExample';
import { BookProgressExample } from './BookProgressExample';
import { FamilyTreeExample } from './FamilyTreeExample';
import { FaqSearchExample } from './FaqSearchExample';
import { JobPostExample } from './JobPostExample';
import { SavingsGoalExample } from './SavingsGoalExample';
import { SharedCostsExample } from './SharedCostsExample';

const examples: Readonly<Record<string, FC>> = {
  BoardColumn: BoardColumnExample,
  JobPost: JobPostExample,
  SavingsGoal: SavingsGoalExample,
  SharedCosts: SharedCostsExample,
  BillSplit: BillSplitExample,
  BookProgress: BookProgressExample,
  FaqSearch: FaqSearchExample,
  FamilyTree: FamilyTreeExample,
};

export { examples };
