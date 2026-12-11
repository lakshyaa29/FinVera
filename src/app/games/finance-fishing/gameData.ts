export interface FishingQuestion {
  id: string;
  question: string;
  options: { text: string; isCorrect: boolean }[];
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const FISHING_DATA: FishingQuestion[] = [
  {
    id: 'f1',
    question: 'What does diversification mean?',
    options: [
      { text: 'Spreading investments across different assets', isCorrect: true },
      { text: 'Buying only one stock', isCorrect: false },
      { text: 'Borrowing more money', isCorrect: false },
      { text: 'Trading every day', isCorrect: false }
    ],
    explanation: 'Diversification means spreading investments to reduce dependence on a single asset. It can reduce some risks, but it cannot eliminate all investment risk.',
    difficulty: 'easy'
  },
  {
    id: 'f2',
    question: 'What is an emergency fund?',
    options: [
      { text: 'Money for unexpected expenses', isCorrect: true },
      { text: 'A fund for a new car', isCorrect: false },
      { text: 'Money to invest in crypto', isCorrect: false },
      { text: 'A credit card limit', isCorrect: false }
    ],
    explanation: 'An emergency fund is highly liquid cash set aside strictly for unanticipated financial crises, usually 3-6 months of expenses.',
    difficulty: 'easy'
  },
  {
    id: 'f3',
    question: 'True or False: A debit card allows you to borrow money.',
    options: [
      { text: 'True', isCorrect: false },
      { text: 'False', isCorrect: true }
    ],
    explanation: 'A debit card uses money you already have in your bank account. A credit card allows you to borrow money.',
    difficulty: 'easy'
  },
  {
    id: 'f4',
    question: 'What does a high P/E ratio typically suggest about a stock?',
    options: [
      { text: 'It is undervalued', isCorrect: false },
      { text: 'It is expected to grow, or it is overvalued', isCorrect: true },
      { text: 'The company is bankrupt', isCorrect: false },
      { text: 'It guarantees high dividends', isCorrect: false }
    ],
    explanation: 'A high Price-to-Earnings (P/E) ratio suggests investors expect high earnings growth in the future, or the stock might be overvalued compared to its current earnings.',
    difficulty: 'hard'
  },
  {
    id: 'f5',
    question: 'In a rising interest rate environment, what generally happens to bond prices?',
    options: [
      { text: 'They rise', isCorrect: false },
      { text: 'They fall', isCorrect: true },
      { text: 'They stay exactly the same', isCorrect: false },
      { text: 'They become stocks', isCorrect: false }
    ],
    explanation: 'When new bonds are issued at higher interest rates, existing bonds with lower rates become less attractive, causing their prices to fall.',
    difficulty: 'hard'
  },
  {
    id: 'f6',
    question: 'What is a mutual fund?',
    options: [
      { text: 'A pool of money managed by professionals', isCorrect: true },
      { text: 'A government tax', isCorrect: false },
      { text: 'A type of personal loan', isCorrect: false },
      { text: 'A fixed deposit', isCorrect: false }
    ],
    explanation: 'A mutual fund pools money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities, managed by a professional fund manager.',
    difficulty: 'medium'
  },
  {
    id: 'f7',
    question: 'What is the "Rule of 72"?',
    options: [
      { text: 'A rule to calculate years to double investment', isCorrect: true },
      { text: 'The age you can retire', isCorrect: false },
      { text: 'The maximum tax rate', isCorrect: false },
      { text: 'A rule for stock trading', isCorrect: false }
    ],
    explanation: 'The Rule of 72 is a quick mental math shortcut. Divide 72 by your expected annual interest rate to estimate how many years it will take for your money to double.',
    difficulty: 'medium'
  }
];
