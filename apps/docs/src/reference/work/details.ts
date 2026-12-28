import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  BoardColumn: {
    notes: [
      'Cards move with a button or a menu. They cannot be dragged.',
      'A full column gets a warning color, but it still takes cards. Stop them in `onMove` if you want to.',
      'It is one column. Put several below each other, or into a row on a wide screen.',
    ],
    related: ['Checklist', 'Gantt', 'Tabs'],
    props: {
      cards: 'The tasks in this column.',
      onMove: 'Gets the id of the card and the column it goes to.',
    },
  },
  JobPost: {
    notes: ['The facts go below each other when there is little room for them.'],
    related: ['Facts', 'PropertyCard', 'Card'],
    props: {
      title: 'The name of the job.',
      text: 'What the job is about.',
      saved: 'Whether people saved it for later.',
      onSavedChange: 'Runs when the bookmark is pressed.',
      applied: 'Whether they applied. The button is then off and says so.',
      onApply: 'Runs when the button to apply is pressed.',
    },
  },
  SavingsGoal: {
    notes: [
      'The months that are left are rounded up.',
      'The buttons are off once the goal is reached.',
    ],
    related: ['ProgressBar', 'MoneyField', 'BalanceHeader'],
    props: { saved: 'How much there is so far.', goal: 'How much it should be.' },
  },
  SharedCosts: {
    notes: [
      'It does not work out who owes whom. Pass one balance for each person.',
      'Only your own debts get a button to pay.',
    ],
    related: ['BillSplit', 'TransactionList', 'Shares'],
    props: {
      title: 'What the costs were for.',
      balances: 'What is open between you and each person.',
    },
  },
  BillSplit: {
    notes: [
      'The price of a dish is shared evenly between everyone who had it.',
      'The amounts always add up to the bill. Cents that remain go to those who lost most in rounding.',
      'The buttons show the first two letters of a name, and screen readers read all of it.',
    ],
    related: ['SharedCosts', 'TipPicker', 'Receipt'],
    props: {
      people: 'Everyone at the table.',
      dishes: 'The lines of the bill.',
      value: 'The ids of the people who had each dish, by the id of the dish.',
      onChange: 'Gets the whole object with the change in it.',
    },
  },
  BookProgress: {
    notes: ['Drag the bar to change the page. On the web the arrow keys turn one page.'],
    related: ['ProgressBar', 'Slider', 'ActivityGrid'],
    props: {
      title: 'The title of the book.',
      author: 'Who wrote it.',
      onChange: 'Gets the new page while the bar is dragged.',
    },
  },
  FaqSearch: {
    notes: [
      'It searches the questions and the answers for every word that is typed.',
      'Without a search all questions are closed. During one, those it finds are open.',
    ],
    related: ['FoldOut', 'SearchField', 'NothingFound'],
    props: {
      questions: 'All questions with their answers.',
      placeholder: 'Shows in the empty field. It is the `label` unless set.',
    },
  },
  FamilyTree: {
    notes: ['It starts from one person or couple, so it cannot show the parents of both partners.'],
    related: ['Avatar', 'FileTree', 'Bracket'],
    props: {
      label: 'Names the tree for screen readers. It is not visible.',
      onPressPerson:
        'Gets the id of the person that was pressed. Without it nobody can be pressed.',
    },
  },
};

export { details };
