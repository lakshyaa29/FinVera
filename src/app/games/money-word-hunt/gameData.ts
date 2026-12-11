export interface WordData {
  word: string;
  definition: string;
  example: string;
  question: string;
  options: { text: string; isCorrect: boolean }[];
  explanation: string;
}

export const WORD_HUNT_DATA: WordData[] = [
  {
    word: 'SIP',
    definition: 'A Systematic Investment Plan lets you invest a fixed amount regularly into a mutual fund.',
    example: 'If you invest ₹500 every month, you contribute ₹6,000 over 12 months, excluding returns, fees, and taxes.',
    question: 'If you invest ₹500 monthly for 12 months, how much will you contribute?',
    options: [
      { text: '₹3,000', isCorrect: false },
      { text: '₹5,000', isCorrect: false },
      { text: '₹6,000', isCorrect: true },
      { text: '₹12,000', isCorrect: false }
    ],
    explanation: '₹500 x 12 months = ₹6,000 in total contributions.'
  },
  {
    word: 'EQUITY',
    definition: 'Ownership interest in a company, typically in the form of shares or stock.',
    example: 'If a company has 100 shares and you own 10, you hold 10% equity in that business.',
    question: 'What does owning equity in a company mean?',
    options: [
      { text: 'You loaned the company money', isCorrect: false },
      { text: 'You are a partial owner of the company', isCorrect: true },
      { text: 'You are an employee', isCorrect: false },
      { text: 'You owe the company money', isCorrect: false }
    ],
    explanation: 'Equity means ownership. Shareholders are partial owners of the company.'
  },
  {
    word: 'INFLATION',
    definition: 'The gradual rate at which the general level of prices for goods and services rises, eroding the purchasing power of money over time.',
    example: 'If inflation is 6%, a ₹100 item will cost ₹106 next year.',
    question: 'If annual inflation is 6% and your bank savings account earns 3%, what happens to your purchasing power?',
    options: [
      { text: 'It increases by 3%', isCorrect: false },
      { text: 'It decreases by 3%', isCorrect: true },
      { text: 'It stays the same', isCorrect: false },
      { text: 'It increases by 9%', isCorrect: false }
    ],
    explanation: 'Since prices rise faster (6%) than your money grows (3%), your real purchasing power shrinks by about 3%.'
  },
  {
    word: 'BUDGET',
    definition: 'A financial plan that tracks your income and limits your expenses to ensure you can save and not overspend.',
    example: 'Using the 50/30/20 rule, you allocate 50% to needs, 30% to wants, and 20% to savings.',
    question: 'What is the primary purpose of a budget?',
    options: [
      { text: 'To stop you from spending any money', isCorrect: false },
      { text: 'To track income and direct spending intentionally', isCorrect: true },
      { text: 'To qualify for a larger loan', isCorrect: false },
      { text: 'To calculate investment taxes', isCorrect: false }
    ],
    explanation: 'A budget doesn\'t stop you from spending; it helps you spend intentionally on things that matter while saving for the future.'
  },
  {
    word: 'DIVIDEND',
    definition: 'A portion of a company\'s profit paid regularly (typically annually or quarterly) to its shareholders.',
    example: 'If you own 100 shares of a company that declares a ₹5 dividend per share, you receive ₹500.',
    question: 'Why do companies pay dividends?',
    options: [
      { text: 'To distribute a portion of profits to shareholders', isCorrect: true },
      { text: 'To pay off their corporate debt', isCorrect: false },
      { text: 'To increase the stock price automatically', isCorrect: false },
      { text: 'To pay employee salaries', isCorrect: false }
    ],
    explanation: 'When a company makes a profit, it can either reinvest it into the business or distribute a portion to shareholders as a dividend.'
  },
  {
    word: 'COMPOUND',
    definition: 'Earning interest on both your original investment and the interest it has already accumulated.',
    example: 'Investing ₹10,000 at 10% gives you ₹1,000 interest in year one. In year two, you earn 10% on ₹11,000 (which is ₹1,100).',
    question: 'What makes compound interest so powerful over long periods?',
    options: [
      { text: 'It guarantees a fixed positive return', isCorrect: false },
      { text: 'It allows you to earn interest on your previously earned interest', isCorrect: true },
      { text: 'It avoids all market volatility', isCorrect: false },
      { text: 'It completely eliminates taxes', isCorrect: false }
    ],
    explanation: 'Compounding accelerates growth because your earnings start generating their own earnings.'
  },
  {
    word: 'ETF',
    definition: 'An Exchange Traded Fund (ETF) is a basket of securities that tracks an underlying index and can be traded on a stock exchange like a regular stock.',
    example: 'A Nifty 50 ETF holds the top 50 Indian companies in the same proportion as the index.',
    question: 'Which of the following is true about ETFs?',
    options: [
      { text: 'They can only be bought directly from a mutual fund house', isCorrect: false },
      { text: 'They trade on stock exchanges throughout the day like shares', isCorrect: true },
      { text: 'They guarantee a fixed return', isCorrect: false },
      { text: 'They usually have higher fees than actively managed funds', isCorrect: false }
    ],
    explanation: 'Unlike traditional mutual funds which price once a day, ETFs can be bought and sold on the stock market during trading hours.'
  },
  {
    word: 'ASSET',
    definition: 'A resource with economic value that you own or control with the expectation that it will provide a future benefit.',
    example: 'Stocks, real estate, and bonds are assets because they can generate income or appreciate in value.',
    question: 'Which of the following is considered a financial asset?',
    options: [
      { text: 'A high-interest personal loan', isCorrect: false },
      { text: 'A credit card balance', isCorrect: false },
      { text: 'A dividend-paying stock portfolio', isCorrect: true },
      { text: 'A depreciating luxury car', isCorrect: false }
    ],
    explanation: 'An asset puts money in your pocket or holds value, like a stock portfolio. Loans and credit card balances are liabilities.'
  },
  {
    word: 'LIABILITY',
    definition: 'A financial debt or obligation that you owe to another party.',
    example: 'If you take a ₹50,000 loan to buy a phone, that loan is a liability you must repay with interest.',
    question: 'What is the main difference between an asset and a liability?',
    options: [
      { text: 'Assets cost money to maintain; liabilities are free', isCorrect: false },
      { text: 'Assets put money in your pocket; liabilities take money out', isCorrect: true },
      { text: 'Assets are always physical; liabilities are digital', isCorrect: false },
      { text: 'There is no difference', isCorrect: false }
    ],
    explanation: 'In simple terms, assets (like investments) have the potential to grow your wealth, while liabilities (like debts) cost you money over time.'
  },
  {
    word: 'RISK',
    definition: 'The possibility that an investment\'s actual return will differ from the expected return, including the possibility of losing some or all of the original investment.',
    example: 'Investing in a single startup carries higher risk than investing in a diversified index fund.',
    question: 'In investing, how are risk and potential return generally related?',
    options: [
      { text: 'Higher risk usually comes with lower potential returns', isCorrect: false },
      { text: 'Higher risk usually requires higher potential returns to justify it', isCorrect: true },
      { text: 'They are completely unrelated', isCorrect: false },
      { text: 'Lower risk guarantees higher returns', isCorrect: false }
    ],
    explanation: 'Investors demand a higher potential return as compensation for taking on a higher level of risk.'
  }
];
