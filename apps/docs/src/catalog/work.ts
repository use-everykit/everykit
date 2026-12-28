import { type CatalogGroup } from './types';

const work: CatalogGroup = {
  slug: 'work',
  title: 'Work',
  icon: 'briefcase',
  summary: 'Kanban columns, job listings, split bills, shared costs and savings goals.',
  entries: {
    BoardColumn: {
      summary: 'A kanban column with task cards, a limit, and a button to move each card on.',
      keywords: 'kanban board tasks project cards agile',
    },
    JobPost: {
      summary: 'A job listing with the pay and the hours, to save for later or apply for.',
      keywords: 'job listing vacancy career hiring recruiting apply',
    },
    SavingsGoal: {
      summary: 'Progress toward a savings goal, the time it still takes and buttons to add money.',
      keywords: 'savings goal money pot budget target piggy bank',
    },
    SharedCosts: {
      summary: 'Group expenses that show who owes whom, with a button to pay your share.',
      keywords: 'split expenses debts group trip roommates settle up',
    },
    BillSplit: {
      summary: 'Splits a restaurant bill by who had what, and adds up what each person pays.',
      keywords: 'split bill restaurant check share dinner dutch',
    },
    BookProgress: {
      summary: 'A reading tracker with the cover, the current page and how much is left.',
      keywords: 'reading tracker book pages ebook progress library',
    },
    FaqSearch: {
      summary: 'A searchable FAQ. Matching questions open as people type.',
      keywords: 'faq help center questions answers support knowledge base',
    },
    FamilyTree: {
      summary: 'A family tree of couples and their children that scrolls sideways when it is wide.',
      keywords: 'genealogy ancestors relatives org chart hierarchy',
    },
  },
};

export { work };
