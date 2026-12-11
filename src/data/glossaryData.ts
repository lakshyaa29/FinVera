import { PlayableConcept, ConceptComparison, DailyFinanceChallenge } from '../types';

export const PLAYABLE_CONCEPTS: PlayableConcept[] = [
  // ==========================================
  // 1. 💰 MONEY BASICS
  // ==========================================
  {
    id: 'inflation',
    term: 'Inflation',
    category: 'Money Basics',
    categoryIcon: '💰',
    difficulty: 'Beginner',
    simpleOneLiner: 'Your money slowly buys less as everyday prices rise over time.',
    definition: 'The rate at which the general level of prices for goods and services rises, progressively eroding the purchasing power of currency.',
    simpleExplanation: 'The reason why a plate of street samosas that cost ₹5 a decade ago costs ₹20 today.',
    example: 'At 6% annual inflation, an item costing ₹100 today will cost ₹179 in 10 years.',
    explanations: {
      beginner: 'Imagine ₹100 in your pocket. Today it buys a tasty burger. Next year, because of inflation, that exact same burger costs ₹106. Your note stayed ₹100, but its buying muscle shrank.',
      normal: 'Inflation is the annual percentage increase in the average price index (like India’s CPI). It means if your salary or investments don’t grow faster than 6%, you are actually losing purchasing power every year.',
      deepDive: 'Driven by demand-pull (excess liquidity chasing scarce goods) or cost-push (rising input costs like crude oil). The Reserve Bank of India (RBI) uses the Monetary Policy Committee to target inflation within a 4% (+/- 2%) band.'
    },
    characterScenario: {
      name: 'Meet Rahul',
      avatar: '👨💼',
      story: 'Rahul kept ₹1,00,000 in cash locked in his home almirah for 5 years because he thought banks were risky. General prices rose 6% every year.',
      takeaway: 'After 5 years, Rahul still has ₹1,00,000 in paper notes, but that money can now only purchase what ₹74,725 could buy when he first hid it!'
    },
    visualDemo: {
      type: 'inflation',
      title: 'The Shrinking Rupee Demonstration',
      subtitle: 'Watch what happens to your purchasing power over 1, 5, and 10 years',
      explanation: 'With 6% average inflation, ₹100 today covers a full ₹100 burger meal. In 10 years, that same meal costs ₹179, meaning your ₹100 only buys half a burger.'
    },
    interactiveWidget: {
      type: 'inflation-slider',
      title: 'Interactive Purchasing Power Simulator',
      instruction: 'Adjust the amount, inflation rate, and years to calculate what your money will genuinely be worth.',
      defaultValues: { amount: 10000, rate: 6, years: 10 }
    },
    quiz: {
      question: 'Rahul has ₹50,000 cash in his locker for 10 years. Inflation averages 6% per year. What happens?',
      scenario: 'Cash kept under a mattress earns 0% interest while everyday prices continue to climb.',
      options: [
        { text: 'His money grows because cash is safe from stock market crashes', isCorrect: false, explanation: 'Cash never grows on its own; it stays nominal.' },
        { text: 'His ₹50,000 remains exactly ₹50,000 in purchasing power', isCorrect: false, explanation: 'The number on the note stays the same, but prices increase.' },
        { text: 'His purchasing power falls significantly because goods cost more', isCorrect: true, explanation: 'Correct! At 6% inflation, ₹50,000 will only buy goods worth ~₹27,900 in today’s value.' },
        { text: 'The government replaces his notes with interest', isCorrect: false, explanation: 'Governments do not pay interest on unbanked paper currency.' }
      ]
    },
    stillConfused: 'Think of inflation like a leaky bucket: if you don’t pour in fresh water through investment returns faster than the leak (inflation), your bucket slowly empties out.',
    searchKeywords: ['prices rising', 'purchasing power', 'cpi', 'samosa index', 'money losing value', 'cost of living'],
    relatedFeature: { label: 'Try Inflation Calculator', href: '/calculators?type=inflation', iconName: 'Calculator' },
    relatedLessonId: 'silent-tax-inflation',
    relatedCalculator: 'inflation',
    order: 1
  },
  {
    id: 'needs-vs-wants',
    term: 'Needs vs Wants',
    category: 'Money Basics',
    categoryIcon: '💰',
    difficulty: 'Beginner',
    simpleOneLiner: 'Needs keep you alive and employed; wants make your life fun and comfortable.',
    definition: 'The fundamental financial budgeting distinction between non-negotiable living essentials and discretionary lifestyle upgrades.',
    simpleExplanation: 'Food, rent, and electricity are needs. Weekend dining out, latest flagship smartphones, and streaming subscriptions are wants.',
    example: 'Buying groceries for dinner is a need; ordering ₹450 gourmet pasta on Zomato is a want.',
    explanations: {
      beginner: 'A need is something you cannot survive or work without (basic food, shelter, medicines). A want is anything you can live without for 30 days without serious harm.',
      normal: 'Distinguishing needs from wants prevents lifestyle inflation. A common rule of thumb is using a 48-hour pause rule for any discretionary spend above ₹2,000.',
      deepDive: 'Behavioral finance demonstrates that dopamine surges accompany impulse purchases of wants. Automating savings immediately upon salary credit eliminates willpower exhaustion.'
    },
    characterScenario: {
      name: 'Meet Ananya',
      avatar: '👩💻',
      story: 'Ananya earns ₹40,000/month. She loves gadgets and bought an EMI smartphone for ₹60,000 while skipping her emergency fund contribution.',
      takeaway: 'When her laptop broke down, she had to borrow from friends at high stress because she categorized an expensive want as an urgent priority.'
    },
    visualDemo: {
      type: 'generic',
      title: 'The Essential vs Lifestyle Filter',
      subtitle: 'Categorizing daily spending items',
      explanation: 'Needs form your foundation. Once needs are secured and savings automated, guilt-free spending on wants becomes sustainable.'
    },
    interactiveWidget: {
      type: 'budget-503020',
      title: '50/30/20 Budget Allocator',
      instruction: 'Enter your monthly take-home salary to split it into Needs (50%), Wants (30%), and Savings (20%).',
      defaultValues: { salary: 50000 }
    },
    quiz: {
      question: 'Which of the following is an example of a genuine NEED rather than a WANT?',
      scenario: 'You are analyzing your monthly bank statement to find places to cut back.',
      options: [
        { text: 'A premium OTT subscription package', isCorrect: false, explanation: 'Entertainment is discretionary and can be paused.' },
        { text: 'Basic health insurance premium', isCorrect: true, explanation: 'Correct! Health insurance protects your life and prevents catastrophic medical bankruptcy.' },
        { text: 'Branded running shoes on 50% discount', isCorrect: false, explanation: 'Discounts often tempt us into buying wants we wouldn’t otherwise need.' },
        { text: 'Daily takeaway cappuccino', isCorrect: false, explanation: 'Coffee made at home costs ₹10 vs ₹250 at a cafe.' }
      ]
    },
    stillConfused: 'If you had to survive on a desert island for a month, you would need water and shelter. You wouldn’t die without Netflix or sneakers.',
    searchKeywords: ['budgeting', '50 30 20', 'lifestyle creep', 'expenses', 'frugal living'],
    relatedFeature: { label: 'Open Savings Goal Calc', href: '/calculators?type=savings-goal', iconName: 'Calculator' },
    relatedLessonId: 'needs-vs-wants',
    order: 2
  },
  {
    id: 'emergency-fund',
    term: 'Emergency Fund',
    category: 'Money Basics',
    categoryIcon: '💰',
    difficulty: 'Beginner',
    simpleOneLiner: 'A financial shock-absorber keeping 3 to 6 months of living expenses safe.',
    definition: 'A dedicated pool of highly liquid capital set aside solely to protect against unforeseen crises like medical emergencies, job loss, or urgent repairs.',
    simpleExplanation: 'Your personal financial airbag. If life crashes, you walk away unharmed without taking high-interest loans.',
    example: 'Keeping ₹1,50,000 in a sweep-in fixed deposit when your monthly mandatory expenses are ₹25,000.',
    explanations: {
      beginner: 'Think of it as peace-of-mind money. You never invest it for risky stock returns; you keep it in a safe bank account where you can withdraw it at 2 AM.',
      normal: 'An emergency fund should cover 3 to 6 months of mandatory needs (rent, groceries, utilities, existing EMIs, basic insurance).',
      deepDive: 'Capital preservation and liquidity take precedence over yield. Optimal parking vehicles include savings accounts with sweep-in FDs or high-quality Liquid Mutual Funds.'
    },
    characterScenario: {
      name: 'Meet Vikram',
      avatar: '👨🎓',
      story: 'Vikram had ₹2,00,000 savings and put 100% into speculative small-cap stocks. Two weeks later, his father needed an urgent ₹60,000 medical procedure while the market was down 20%.',
      takeaway: 'Vikram was forced to sell his stocks at a ₹15,000 loss because he had zero liquid emergency cash!'
    },
    visualDemo: {
      type: 'emergency-fund',
      title: 'The Financial Airbag in Action',
      subtitle: 'How an emergency cushion prevents debt spirals',
      explanation: 'Without a cushion, unexpected expenses force high-interest credit card debt (36–42% APR). With a cushion, life’s shocks are absorbed smoothly.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Calculate Your Emergency Shield',
      instruction: 'Calculate the exact safety cushion required for your lifestyle.',
      defaultValues: { rent: 15000, food: 8000, utilities: 4000, emi: 5000 }
    },
    quiz: {
      question: 'Where is the ideal place to keep your 3–6 month emergency fund?',
      scenario: 'You want maximum safety and immediate withdrawal capability within minutes.',
      options: [
        { text: 'In volatile crypto or high-growth penny stocks', isCorrect: false, explanation: 'Value could drop 50% just when you need the cash urgently.' },
        { text: 'In a real estate property plot', isCorrect: false, explanation: 'Real estate takes months or years to sell and convert to cash.' },
        { text: 'In a high-liquidity bank savings account or sweep-in FD', isCorrect: true, explanation: 'Correct! Zero market volatility and instantly withdrawable via UPI or ATM.' },
        { text: 'In 10-year locked tax-saving ELSS funds', isCorrect: false, explanation: 'ELSS has a compulsory 3-year lock-in period with zero early withdrawal.' }
      ]
    },
    stillConfused: 'You don’t buy a spare tire to make your car go faster; you keep it in the trunk so a flat tire doesn’t leave you stranded on the highway.',
    searchKeywords: ['rainy day fund', 'financial safety', 'job loss protection', 'liquidity', 'medical buffer'],
    relatedFeature: { label: 'Check Money Health', href: '/health', iconName: 'Activity' },
    relatedLessonId: 'emergency-fund-basics',
    order: 3
  },

  // ==========================================
  // 2. 🏦 BANKING
  // ==========================================
  {
    id: 'repo-rate',
    term: 'Repo Rate',
    category: 'Banking',
    categoryIcon: '🏦',
    difficulty: 'Intermediate',
    simpleOneLiner: 'The benchmark interest rate at which RBI lends short-term money to commercial banks.',
    definition: 'The key policy interest rate set by the Reserve Bank of India (RBI) Monetary Policy Committee, governing credit availability and interest rates nationwide.',
    simpleExplanation: 'When the RBI increases the repo rate, your home loan and car loan EMIs become more expensive, but your FD interest rates go up.',
    example: 'RBI hikes repo rate by 50 bps (0.50%) → SBI increases lending rate → Your home loan EMI jumps from ₹24,000 to ₹25,200.',
    explanations: {
      beginner: 'RBI is the bank for banks. If RBI charges banks higher interest to borrow, banks pass that extra cost directly onto you through higher loan rates.',
      normal: 'When inflation is too high, RBI increases the repo rate to make borrowing expensive and cool down spending. When the economy slows, RBI cuts repo rates to stimulate borrowing.',
      deepDive: 'Transmitted via Marginal Cost of Funds Based Lending Rate (MCLR) and External Benchmark Lending Rate (EBLR). Floating-rate retail loans reset automatically when repo rates change.'
    },
    characterScenario: {
      name: 'Meet Suresh',
      avatar: '👨💼',
      story: 'Suresh took a ₹40 Lakh floating-rate home loan when the repo rate was 4.0%. Over the next two years, RBI increased the repo rate to 6.5% to combat inflation.',
      takeaway: 'Suresh was shocked to discover his loan tenure extended by 7 additional years because his bank raised the interest rate from 6.8% to 9.3%!'
    },
    visualDemo: {
      type: 'repo-rate',
      title: 'The Monetary Policy Domino Effect',
      subtitle: 'How RBI decisions flow down to your wallet',
      explanation: 'RBI Hikes Rate (6.5%) → Banks Borrow at Higher Cost → Banks Hike Lending Rates → Loan EMIs Rise → People Spend Less → Inflation Cools Down.'
    },
    interactiveWidget: {
      type: 'repo-toggle',
      title: 'RBI Rate Hike / Cut Simulator',
      instruction: 'Toggle the RBI repo rate up or down to see the immediate effect on a ₹30 Lakh home loan EMI and 1-year FD returns.',
      defaultValues: { loanAmount: 3000000, currentRate: 8.5 }
    },
    quiz: {
      question: 'If the Reserve Bank of India (RBI) RAISES the repo rate by 0.50%, what is most likely to happen?',
      scenario: 'The central bank is trying to bring high retail inflation under control.',
      options: [
        { text: 'Bank loan EMIs will decrease and credit cards become cheaper', isCorrect: false, explanation: 'Higher borrowing costs lead to higher EMIs, not lower.' },
        { text: 'New fixed deposit (FD) interest rates and loan rates will tend to rise', isCorrect: true, explanation: 'Correct! Banks pay more on deposits and charge more on loans.' },
        { text: 'Stock markets are guaranteed to double overnight', isCorrect: false, explanation: 'Rate hikes increase capital costs for companies and often cool stock valuations.' },
        { text: 'The value of the Indian Rupee drops to zero', isCorrect: false, explanation: 'Rate hikes actually help strengthen and stabilize currency value.' }
      ]
    },
    stillConfused: 'If the wholesale price of milk increases for your local tea stall, your cup of chai will cost more the next morning. RBI is the wholesale lender for banks.',
    searchKeywords: ['rbi', 'central bank', 'interest rate hike', 'monetary policy', 'home loan interest', 'fd rates'],
    relatedFeature: { label: 'Calculate Loan EMI', href: '/calculators?type=emi', iconName: 'Calculator' },
    relatedLessonId: 'banking-rbi-repo-rate',
    relatedCalculator: 'emi',
    order: 1
  },
  {
    id: 'fixed-deposit',
    term: 'Fixed Deposit (FD)',
    category: 'Banking',
    categoryIcon: '🏦',
    difficulty: 'Beginner',
    simpleOneLiner: 'Lending money to a bank for a fixed duration in return for guaranteed interest.',
    definition: 'A term deposit offered by banks and NBFCs providing a predetermined, guaranteed interest rate until a designated maturity date.',
    simpleExplanation: 'Locking away ₹50,000 with a bank for 1 year at 7% interest. You get back ₹53,500 guaranteed, rain or shine.',
    example: 'Investing ₹1,00,000 in a 3-year senior citizen FD at 7.5% per annum.',
    explanations: {
      beginner: 'You promise not to touch your money for a fixed time (like 1 or 3 years). In exchange, the bank pays you a guaranteed return with zero stock market risk.',
      normal: 'FD interest is fully taxable according to your income tax slab under "Income from Other Sources". Banks deduct 10% TDS if annual interest exceeds ₹40,000.',
      deepDive: 'Insured up to ₹5,00,000 per bank by DICGC (Deposit Insurance and Credit Guarantee Corporation), covering both principal and accrued interest.'
    },
    characterScenario: {
      name: 'Meet Ramesh Ji',
      avatar: '👴',
      story: 'Ramesh Ji is retired and needs guaranteed monthly income. He invested ₹20 Lakhs in high-interest bank FDs across two different banks.',
      takeaway: 'He receives reliable monthly interest without worrying about whether the stock market is crashing or rallying.'
    },
    visualDemo: {
      type: 'generic',
      title: 'Guaranteed Principal & Interest Growth',
      subtitle: 'Predictable returns over fixed horizons',
      explanation: 'Unlike equity markets which fluctuate wildly, an FD curve is a straight, predictable upward line.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'FD Maturity Calculator',
      instruction: 'See your guaranteed returns across tenures.',
      defaultValues: { principal: 100000, rate: 7.25, tenureYears: 3 }
    },
    quiz: {
      question: 'Under RBI’s DICGC insurance scheme, up to how much bank deposit is insured per depositor in a bank?',
      scenario: 'You want to know how safe your money is in an Indian commercial bank.',
      options: [
        { text: '₹1,00,000 total', isCorrect: false, explanation: 'The limit was raised from ₹1 Lakh to ₹5 Lakhs in 2020.' },
        { text: '₹5,00,000 (Principal + Interest combined)', isCorrect: true, explanation: 'Correct! Up to ₹5 Lakhs is 100% insured by the government per bank.' },
        { text: '₹50,00,000', isCorrect: false, explanation: 'The statutory limit is currently capped at ₹5 Lakhs.' },
        { text: 'Zero; banks offer no government protection', isCorrect: false, explanation: 'DICGC backed by RBI provides legal statutory protection.' }
      ]
    },
    stillConfused: 'It is like renting your room to a reliable tenant for 12 months with a signed contract guaranteeing the exact rent on the 1st of every month.',
    searchKeywords: ['term deposit', 'dicgc', 'guaranteed return', 'bank interest', 'senior citizen fd'],
    relatedFeature: { label: 'Explore Calculators', href: '/calculators', iconName: 'Calculator' },
    relatedLessonId: 'fixed-vs-recurring-deposits',
    order: 2
  },

  // ==========================================
  // 3. 💳 CREDIT
  // ==========================================
  {
    id: 'cibil-score',
    term: 'Credit Score (CIBIL)',
    category: 'Credit',
    categoryIcon: '💳',
    difficulty: 'Beginner',
    simpleOneLiner: 'A 3-digit score (300 to 900) representing your financial trustworthiness to lenders.',
    definition: 'A numerical rating calculated by credit rating bureaus evaluating a borrower’s credit history, repayment track record, and default probability.',
    simpleExplanation: 'Your financial report card. Scores above 750 get instant loan approvals and the lowest interest rates in India.',
    example: 'Having a 790 CIBIL score allows you to secure a car loan at 8.7% instead of 11.5%, saving ₹45,000.',
    explanations: {
      beginner: 'Every time you borrow money or use a credit card, bureaus record whether you paid on time. Pay on time = score goes up. Miss a payment = score plummets.',
      normal: 'The score is driven by: Payment history (35%), Credit utilization ratio (30%), Credit history duration (15%), Credit mix (10%), and Recent inquiries (10%).',
      deepDive: 'Hard inquiries occur when you submit loan applications, temporarily shaving 5–10 points. Soft inquiries (checking your own score via credit apps) have zero negative impact.'
    },
    characterScenario: {
      name: 'Meet Priya',
      avatar: '👩💼',
      story: 'Priya always paid only the "Minimum Due" on her credit card for 8 months and maxed out her ₹1,00,000 limit to 95%. Her CIBIL dropped to 640.',
      takeaway: 'When applying for her dream home loan, the bank rejected her application because her score indicated high credit strain and risk of default!'
    },
    visualDemo: {
      type: 'cibil-score',
      title: 'The 300 to 900 Credit Score Gauge',
      subtitle: 'Understanding the credit ranges from Poor to Excellent',
      explanation: '300-650: Poor (Loans rejected) | 650-749: Fair (Higher interest rates) | 750-900: Prime / Excellent (Instant approval, lowest rates).'
    },
    interactiveWidget: {
      type: 'cibil-simulator',
      title: 'Credit Score Health Simulator',
      instruction: 'Select positive or negative habits to see how your score needle responds.',
      defaultValues: { initialScore: 720 }
    },
    quiz: {
      question: 'What is the most effective single habit to build and protect a high 750+ CIBIL score?',
      scenario: 'You recently got your first credit card and want to maintain pristine credit.',
      options: [
        { text: 'Paying only the Minimum Amount Due every month', isCorrect: false, explanation: 'Minimum due triggers 36–42% interest on the remaining balance!' },
        { text: 'Paying the full bill on or before the due date every single month', isCorrect: true, explanation: 'Correct! 100% on-time repayment history accounts for 35% of your total credit score.' },
        { text: 'Applying for 5 different credit cards simultaneously', isCorrect: false, explanation: 'Multiple hard inquiries raise red flags of credit hunger.' },
        { text: 'Using 100% of your credit limit every month', isCorrect: false, explanation: 'High utilization (above 30%) damages your credit score.' }
      ]
    },
    stillConfused: 'If a friend borrows ₹500 and pays it back the very next day, you’ll gladly lend him ₹2,000 next time. If he makes excuses for months, you won’t lend him a single rupee.',
    searchKeywords: ['cibil', 'credit rating', 'experian', 'crif', 'loan eligibility', 'credit card score'],
    relatedFeature: { label: 'Check Credit Health', href: '/health', iconName: 'Activity' },
    relatedLessonId: 'credit-score-cibil',
    order: 1
  },
  {
    id: 'emi',
    term: 'EMI (Equated Monthly Installment)',
    category: 'Credit',
    categoryIcon: '💳',
    difficulty: 'Beginner',
    simpleOneLiner: 'A fixed monthly sum paid to clear both loan interest and principal over time.',
    definition: 'A set payment amount made by a borrower to a financial institution on a fixed date each month to extinguish debt over a stated tenure.',
    simpleExplanation: 'The fixed monthly amount you pay back to the bank so your car or apartment becomes 100% yours over time.',
    example: 'Borrowing ₹25 Lakhs for 20 years at 8.5% interest results in an EMI of ₹21,696 each month.',
    explanations: {
      beginner: 'Every EMI payment contains two parts: part of it pays the interest fee to the bank, and the remaining part reduces your original loan amount.',
      normal: 'In the initial years of a long-term loan (like a home loan), up to 75% of your monthly EMI goes towards paying interest, with very little principal reduction.',
      deepDive: 'Calculated using amortization: EMI = P × r × (1 + r)^n / [(1 + r)^n - 1]. Making extra prepayments directly against principal drastically slashes overall interest outgo.'
    },
    characterScenario: {
      name: 'Meet Amit',
      avatar: '👨💼',
      story: 'Amit took a ₹30 Lakh loan for 20 years. He decided to pay just 1 extra EMI every year (13 payments instead of 12).',
      takeaway: 'That single extra payment every year cut his loan tenure by over 4 years and saved him more than ₹6,50,000 in pure interest!'
    },
    visualDemo: {
      type: 'generic',
      title: 'Principal vs Interest Split Across Tenure',
      subtitle: 'Watch interest dominate early years and principal take over later',
      explanation: 'Year 1: 75% Interest, 25% Principal. Year 15: 25% Interest, 75% Principal. Prepaying early delivers the biggest savings.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Live Loan EMI Visualizer',
      instruction: 'Calculate your exact monthly EMI and total interest outgo.',
      defaultValues: { principal: 2500000, rate: 8.5, tenureYears: 20 }
    },
    quiz: {
      question: 'During the first 3 years of a 20-year home loan, where does the majority of your monthly EMI go?',
      scenario: 'You are looking at your annual home loan tax interest certificate.',
      options: [
        { text: 'Almost entirely towards clearing the principal loan amount', isCorrect: false, explanation: 'Principal reduction is very low in early loan years.' },
        { text: 'Primarily towards paying accrued bank interest', isCorrect: true, explanation: 'Correct! Due to the reducing balance method, early EMIs are heavily front-loaded with interest.' },
        { text: 'Straight into your savings account as profit', isCorrect: false, explanation: 'EMIs are debt payments, not deposits.' },
        { text: 'Split equally 50% to principal and 50% to government taxes', isCorrect: false, explanation: 'Taxes are not part of basic loan amortization.' }
      ]
    },
    stillConfused: 'It is like paying off an expensive bike in 12 equal monthly instalments instead of paying the entire cash price on day one.',
    searchKeywords: ['home loan emi', 'car loan', 'amortization', 'loan calculator', 'reducing balance interest'],
    relatedFeature: { label: 'Open EMI Calculator', href: '/calculators?type=emi', iconName: 'Calculator' },
    relatedLessonId: 'demystifying-loans-emi',
    relatedCalculator: 'emi',
    order: 2
  },

  // ==========================================
  // 4. 📈 INVESTING
  // ==========================================
  {
    id: 'compound-interest',
    term: 'Compound Interest',
    category: 'Investing',
    categoryIcon: '📈',
    difficulty: 'Beginner',
    simpleOneLiner: 'Earning returns on your returns, creating an exponential wealth snowball.',
    definition: 'Interest calculated on the initial principal capital as well as on the accumulated interest earned over previous investment periods.',
    simpleExplanation: 'The mathematical miracle where your money works for you, and then the money it earned starts working for you too.',
    example: '₹1,00,000 invested at 12% annual return for 30 years multiplies by nearly 30x into ₹29,95,992 without adding any extra cash!',
    explanations: {
      beginner: 'Year 1: ₹100 earns ₹10 → you have ₹110. Year 2: You earn 10% on ₹110 → you get ₹11! Your returns grow bigger and bigger each year automatically.',
      normal: 'Simple interest grows in a straight line; compound interest curves upward exponentially. The secret ingredient is TIME—the final 10 years produce 70% of total wealth.',
      deepDive: 'Expressed as A = P(1 + r/n)^(nt). Warren Buffett famously attributed 99% of his personal wealth to starting at age 11 and allowing compounding to run uninterrupted for 70+ years.'
    },
    characterScenario: {
      name: 'Meet Aryan vs Karan',
      avatar: '👬',
      story: 'Aryan invested ₹5,000/month from age 20 to 30 (10 years) and stopped. Karan started at age 30 and invested ₹5,000/month until age 60 (30 years).',
      takeaway: 'At age 60 (at 12% return), Aryan had ₹2.3 Crore despite investing only ₹6 Lakhs, beating Karan who invested ₹18 Lakhs! Time in the market beats timing the market.'
    },
    visualDemo: {
      type: 'compounding',
      title: 'The Compounding Snowball',
      subtitle: 'Watch interest overtake your principal investment',
      explanation: 'In the early years, your principal is larger than returns. By Year 20, the interest generated every year dwarfs your original investment!'
    },
    interactiveWidget: {
      type: 'compound-sandbox',
      title: 'Dynamic Compounding Growth Simulator',
      instruction: 'Adjust starting principal, monthly SIP, expected return rate, and tenure to visualize your growth curve.',
      defaultValues: { principal: 25000, monthly: 5000, rate: 12, years: 20 }
    },
    quiz: {
      question: 'What is the most critical factor in maximizing the power of compound interest?',
      scenario: 'You want to build substantial long-term wealth for financial independence.',
      options: [
        { text: 'Starting as early as possible and staying invested for a long time', isCorrect: true, explanation: 'Correct! Compounding requires time. The exponential growth hockey stick appears in later decades.' },
        { text: 'Constantly buying and selling stocks every week', isCorrect: false, explanation: 'Frequent trading incurs taxes, brokerage fees, and interrupts compounding.' },
        { text: 'Keeping 100% of your money in a zero-interest checking account', isCorrect: false, explanation: 'Without returns, compounding cannot occur.' },
        { text: 'Borrowing money on your credit card to buy speculative tokens', isCorrect: false, explanation: 'High interest debt destroys wealth faster than compounding creates it.' }
      ]
    },
    stillConfused: 'Imagine rolling a tiny snowball down a giant snowy mountain. At first it barely grows, but by the bottom it becomes a massive avalanche.',
    searchKeywords: ['money growing', 'exponential growth', 'wealth snowball', 'albert einstein 8th wonder', 'cagr', 'sip compounding'],
    relatedFeature: { label: 'Open Compound Interest Calc', href: '/calculators?type=compound-interest', iconName: 'Calculator' },
    relatedLessonId: 'compound-interest',
    relatedCalculator: 'compound-interest',
    order: 1
  },
  {
    id: 'sip',
    term: 'SIP (Systematic Investment Plan)',
    category: 'Investing',
    categoryIcon: '📈',
    difficulty: 'Beginner',
    simpleOneLiner: 'Automating regular monthly investments into mutual funds without timing the market.',
    definition: 'An investment methodology allowing an investor to contribute a predetermined amount at regular intervals into a mutual fund scheme.',
    simpleExplanation: 'Like a monthly subscription to your future self. ₹1,000 gets auto-debited on the 5th of every month into an index fund.',
    example: 'An SIP of ₹5,000/month for 15 years at 12% expected return accumulates ₹25.2 Lakhs from a total deposit of ₹9 Lakhs.',
    explanations: {
      beginner: 'Instead of waiting until you have ₹1 Lakh in hand, you invest small amounts like ₹500 or ₹2,000 every month as soon as your salary credits.',
      normal: 'SIP enforces investing discipline and leverages Rupee-Cost Averaging: when market prices fall, your fixed monthly amount buys more units automatically.',
      deepDive: 'Mitigates behavioral biases like panic selling or FOMO buying at market tops. Step-up SIPs (increasing SIP amount by 10% annually with salary increments) dramatically accelerates wealth creation.'
    },
    characterScenario: {
      name: 'Meet Arjun',
      avatar: '👨💻',
      story: 'Arjun started an SIP of ₹2,500/month right after landing his first job at age 22. When markets crashed during economic panics, he let his SIP run uninterrupted.',
      takeaway: 'During market crashes, his ₹2,500 bought mutual fund units at massive discounts, supercharging his portfolio recovery when markets rallied to new highs!'
    },
    visualDemo: {
      type: 'sip',
      title: 'Rupee-Cost Averaging Wave',
      subtitle: 'How buying in both dips and peaks lowers your average cost',
      explanation: 'Month 1: Price ₹50 → ₹2,500 buys 50 units. Month 2: Market drops to ₹25 → ₹2,500 buys 100 units! Your average purchase price drops to ₹33.3.'
    },
    interactiveWidget: {
      type: 'sip-planner',
      title: 'Interactive SIP Wealth Planner',
      instruction: 'Select your monthly investment budget and tenure to see projected wealth creation.',
      defaultValues: { monthly: 5000, rate: 12, years: 15 }
    },
    quiz: {
      question: 'Why is an SIP considered superior for retail investors compared to trying to time the market?',
      scenario: 'You want to invest regularly without checking news headlines and price charts every hour.',
      options: [
        { text: 'It guarantees that stock prices will never drop', isCorrect: false, explanation: 'Markets will fluctuate, but SIP averages out the volatility.' },
        { text: 'It automates discipline and buys more units when prices are down (rupee-cost averaging)', isCorrect: true, explanation: 'Correct! You remove emotional stress and automatically buy dips without guessing tops and bottoms.' },
        { text: 'It avoids paying income tax forever under all Indian laws', isCorrect: false, explanation: 'Capital gains tax applies upon redemption depending on holding duration.' },
        { text: 'It gives you guaranteed fixed returns backed by RBI', isCorrect: false, explanation: 'Mutual funds are market-linked and do not offer guaranteed returns.' }
      ]
    },
    stillConfused: 'Think of buying mangoes: if you buy 1 kg every week all season long, you buy some when prices are high and more when prices drop, getting a fair average price across the year.',
    searchKeywords: ['putting money every month', 'systematic investment', 'monthly investing', 'mutual fund auto debit', 'rupee cost averaging'],
    relatedFeature: { label: 'Open SIP Calculator', href: '/calculators?type=sip', iconName: 'Calculator' },
    relatedLessonId: 'sip-basics',
    relatedCalculator: 'sip',
    order: 2
  },
  {
    id: 'stock',
    term: 'Stock (Equity Share)',
    category: 'Investing',
    categoryIcon: '📈',
    difficulty: 'Beginner',
    simpleOneLiner: 'A legal certificate proving you own a fractional slice of a real-world company.',
    definition: 'A financial instrument representing fractional ownership in a corporation, conveying proportional claims on assets and future earnings.',
    simpleExplanation: 'Buying 1 share of Tata Motors makes you a legitimate co-owner of the company, sharing in its profits and business growth.',
    example: 'If a company has 1,00,000 total shares and you own 1,000 shares, you own exactly 1% of the company.',
    explanations: {
      beginner: 'When a company needs money to build new factories, it divides its ownership into millions of tiny pieces called shares and sells them to the public on the stock exchange.',
      normal: 'Shareholders earn money through two engines: Capital appreciation (share price rising as business grows) and Dividends (cash payouts from company profits).',
      deepDive: 'Equity holders are residual claimants. If a company dissolves, bondholders and debt lenders are paid first; equity holders receive whatever value remains.'
    },
    characterScenario: {
      name: 'Meet Sneha',
      avatar: '👩💼',
      story: 'Sneha noticed everyone around her using UPI via HDFC Bank and buying products on Titan. She bought shares of both companies instead of just being a customer.',
      takeaway: 'As both companies expanded their profits over 8 years, Sneha’s shares multiplied in value by over 400%, turning her consumer spending awareness into wealth!'
    },
    visualDemo: {
      type: 'stock',
      title: 'Company Ownership Pie',
      subtitle: 'See how a business is divided into tradable ownership slices',
      explanation: 'A business is divided into thousands of micro-slices. When the overall business increases revenue and profits, the value of every single slice increases.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Share Ownership & Profit Share Calculator',
      instruction: 'Enter number of shares and company dividend to see your annual payout.',
      defaultValues: { shares: 50, price: 1200, dividendPerShare: 25 }
    },
    quiz: {
      question: 'When you purchase shares of a company on the National Stock Exchange (NSE), what do you actually own?',
      scenario: 'You placed a buy order for 10 shares of Infosys on your broker app.',
      options: [
        { text: 'A loan agreement where the company owes you interest every month', isCorrect: false, explanation: 'That describes a bond or debenture, not equity stock.' },
        { text: 'A fractional ownership stake in the company’s business and future profits', isCorrect: true, explanation: 'Correct! You become a shareholder and fractional legal owner of the company.' },
        { text: 'A physical computer inside the company’s headquarters', isCorrect: false, explanation: 'Shares grant ownership claims on overall business value, not isolated physical items.' },
        { text: 'Guaranteed government employment for life', isCorrect: false, explanation: 'Stock ownership has no connection to employment.' }
      ]
    },
    stillConfused: 'If you and 3 friends chip in ₹25,000 each to buy a coffee cart for ₹1,00,000, each of you owns 25% of the cart and is entitled to 25% of the daily profits.',
    searchKeywords: ['own part of company', 'equity share', 'nse', 'bse', 'shares', 'dalal street', 'dividend'],
    relatedFeature: { label: 'Practice Trading in Simulator', href: '/practice', iconName: 'TrendingUp' },
    relatedLessonId: 'stock-market-basics',
    order: 3
  },
  {
    id: 'mutual-fund',
    term: 'Mutual Fund',
    category: 'Investing',
    categoryIcon: '📈',
    difficulty: 'Beginner',
    simpleOneLiner: 'A pooled investment basket managed by professionals holding dozens of stocks or bonds.',
    definition: 'An investment vehicle managed by an Asset Management Company (AMC) that pools money from thousands of investors to invest in a diversified securities portfolio.',
    simpleExplanation: 'Instead of buying 50 individual company shares yourself, you buy 1 mutual fund unit that holds all 50 shares for you.',
    example: 'Investing ₹500 in a Nifty 50 Index Mutual Fund automatically gives you exposure to the top 50 companies in India.',
    explanations: {
      beginner: 'Think of a mutual fund like a giant fruit basket. Instead of buying whole cartons of apples, mangoes, and oranges yourself, you buy a bowl containing a fresh slice of each.',
      normal: 'Regulated by SEBI. Professional fund managers research companies, buy assets, and handle corporate actions. The price per unit is called the Net Asset Value (NAV).',
      deepDive: 'Split into Active funds (manager tries to beat benchmark index; charges 0.8–1.5% expense ratio) and Passive Index funds (mechanically tracks an index like Nifty 50; charges 0.1–0.3% expense ratio).'
    },
    characterScenario: {
      name: 'Meet Rohit',
      avatar: '👨💻',
      story: 'Rohit had only ₹1,000 to invest each month and didn’t have 5 hours a day to analyze company balance sheets. He chose a broad-market mutual fund.',
      takeaway: 'With just ₹1,000, his money was instantly diversified across 65 leading Indian companies, protecting him if any single company ran into trouble!'
    },
    visualDemo: {
      type: 'diversification',
      title: 'The Pooled Diversification Engine',
      subtitle: 'How one fund unit connects you to dozens of top Indian enterprises',
      explanation: 'Your ₹1,000 is combined with thousands of other investors. The AMC distributes the pool across banking, IT, energy, FMCG, and automotive giants.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Active vs Passive Expense Ratio Impact',
      instruction: 'See how a 1% difference in annual fund management fees impacts wealth over 25 years.',
      defaultValues: { investment: 500000, activeFee: 1.5, passiveFee: 0.2, years: 25 }
    },
    quiz: {
      question: 'What is the primary advantage of a mutual fund for a beginner investor?',
      scenario: 'You have ₹2,000 and want safe, diversified exposure without stock picking.',
      options: [
        { text: 'It promises 100% risk-free guaranteed double returns in 1 year', isCorrect: false, explanation: 'No mutual fund can legally promise or guarantee returns.' },
        { text: 'Instant diversification across dozens of companies with small investment amounts', isCorrect: true, explanation: 'Correct! You get instant diversification and professional portfolio handling with as little as ₹500.' },
        { text: 'You become the Chief Executive Officer (CEO) of all 50 companies', isCorrect: false, explanation: 'Mutual fund unit holders do not participate in day-to-day corporate governance.' },
        { text: 'It completely eliminates all market volatility permanently', isCorrect: false, explanation: 'Mutual funds fluctuate with underlying market prices.' }
      ]
    },
    stillConfused: 'It is like hiring a taxi pool: instead of buying your own bus and driving through traffic yourself, you and other passengers chip in a small fare and let a licensed driver navigate.',
    searchKeywords: ['nav', 'amc', 'flexi cap', 'index fund', 'diversified basket', 'fund manager'],
    relatedFeature: { label: 'Explore SIP Calc', href: '/calculators?type=sip', iconName: 'Calculator' },
    relatedLessonId: 'what-is-mutual-fund',
    order: 4
  },

  // ==========================================
  // 5. 📊 MARKETS
  // ==========================================
  {
    id: 'bull-bear-market',
    term: 'Bull vs Bear Market',
    category: 'Markets',
    categoryIcon: '📊',
    difficulty: 'Beginner',
    simpleOneLiner: 'Bull attacks upward (rising optimism); Bear swipes downward (falling fear).',
    definition: 'Financial market conditions characterized by prolonged rising asset prices and economic optimism (Bull) versus prolonged declining prices of 20%+ accompanied by widespread pessimism (Bear).',
    simpleExplanation: 'Bull market = Green screens, rising indices, economic optimism. Bear market = Red screens, falling stock prices, investor anxiety.',
    example: 'India’s post-2020 rally from Nifty 7,500 to 22,000+ was a historic Bull run; the 2008 global financial crash was a severe Bear market.',
    explanations: {
      beginner: 'A bull thrusts its horns UP into the air (prices going UP). A bear swipes its heavy paws DOWN (prices going DOWN). Markets cycle between both regularly.',
      normal: 'A technical Bear market is declared when major indices drop 20% or more from their recent peak. Bear markets are completely normal and occur on average every 4–7 years.',
      deepDive: 'Historically in India, while bear markets feel painful and terrifying, they are significantly shorter (average 9–14 months) than bull markets (average 3–5 years). Disciplined investors use bear markets to accumulate cheap assets.'
    },
    characterScenario: {
      name: 'Meet Deepak',
      avatar: '👨💼',
      story: 'Deepak panicked during a 25% market correction, sold all his equity funds at rock bottom, and swore off investing. Two years later, the market rebounded 60% higher.',
      takeaway: 'Deepak locked in real losses because he panicked during a temporary bear market instead of recognizing it as a normal cyclical phase!'
    },
    visualDemo: {
      type: 'bull-bear',
      title: 'Market Cycles & Sentiment Waves',
      subtitle: 'Visualizing historical market expansions and contractions',
      explanation: 'Bull phases are long, steady climbs driven by corporate earnings growth. Bear phases are fast, sharp drops driven by fear and panic.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Market Crash vs Long-Term Recovery',
      instruction: 'See how market indices historically recovered after major corrections (2008, 2020).',
      defaultValues: { dropPercent: 30, recoveryYears: 3 }
    },
    quiz: {
      question: 'What is the mathematically sound response for a long-term SIP investor when a Bear market strikes?',
      scenario: 'News headlines scream that the stock market has crashed 22% this quarter.',
      options: [
        { text: 'Panic immediately, sell all holdings, and convert everything to paper cash', isCorrect: false, explanation: 'Selling locks in temporary paper losses into permanent real losses.' },
        { text: 'Continue regular monthly SIPs to accumulate more fund units at discounted prices', isCorrect: true, explanation: 'Correct! Bear markets offer high-quality companies at steep sale discounts.' },
        { text: 'Borrow heavily from loan sharks to gamble on intraday options', isCorrect: false, explanation: 'Leveraged gambling during high volatility leads to catastrophic ruin.' },
        { text: 'Call your bank and ask them to cancel the stock exchange', isCorrect: false, explanation: 'Market cycles are an inherent part of global capitalism.' }
      ]
    },
    stillConfused: 'Think of summer and winter: winter can be unpleasantly cold, but you don’t throw away your summer clothes. You know for a fact summer will return.',
    searchKeywords: ['market crash', 'green vs red', 'sensex fall', 'nifty rally', 'market cycle', 'correction'],
    relatedFeature: { label: 'Trade in Practice Simulator', href: '/practice', iconName: 'TrendingUp' },
    relatedLessonId: 'stock-market-basics',
    order: 1
  },

  // ==========================================
  // 6. ⚖️ RISK
  // ==========================================
  {
    id: 'diversification',
    term: 'Diversification',
    category: 'Risk',
    categoryIcon: '⚖️',
    difficulty: 'Beginner',
    simpleOneLiner: 'Never putting all your financial eggs in one fragile basket.',
    definition: 'A risk-management technique that mixes a wide variety of investments within a portfolio to limit exposure to any single asset or risk factor.',
    simpleExplanation: 'Spreading your savings across stocks, gold, fixed deposits, and government bonds so one disaster cannot ruin you.',
    example: 'If you invest ₹10,000 across 20 companies, one company going bankrupt reduces your portfolio by only 5%, not 100%.',
    explanations: {
      beginner: 'If you bet everything on one horse and it trips, you lose everything. If you back different horses in different races, you stay in the game no matter what.',
      normal: 'True diversification requires combining assets with low or negative correlation: when equities drop during crises, sovereign gold and debt funds often rise or stay steady.',
      deepDive: 'Nobel laureate Harry Markowitz termed diversification the "only free lunch in finance" because it reduces portfolio volatility without necessarily sacrificing expected long-term returns.'
    },
    characterScenario: {
      name: 'Meet Pooja',
      avatar: '👩💻',
      story: 'Pooja put 100% of her savings (₹3,00,000) into a single trending tech startup stock that promised 10x returns. A major regulatory scandal broke out and the stock plunged 85%.',
      takeaway: 'Pooja lost ₹2,55,000 because of zero diversification. Had she spread it across an index fund, gold, and FDs, the drawdown would have been barely noticeable!'
    },
    visualDemo: {
      type: 'diversification',
      title: 'One Basket vs Four Baskets',
      subtitle: 'Watch how portfolio allocation shields you from single-asset catastrophe',
      explanation: 'Basket A (100% in 1 Stock) drops -60% when bad news hits. Basket B (40% Equities, 30% Debt, 20% Gold, 10% Cash) drops only -4% overall.'
    },
    interactiveWidget: {
      type: 'diversify-basket',
      title: 'Portfolio Shock Simulator',
      instruction: 'Distribute ₹10,000 across Stocks, Bonds, Gold, and Cash, then click "Simulate Market Shock" to see how your portfolio holds up.',
      defaultValues: { stocks: 50, bonds: 25, gold: 15, cash: 10 }
    },
    quiz: {
      question: 'Which of the following portfolios demonstrates healthy, resilient diversification?',
      scenario: 'You have ₹1,00,000 to allocate for a 10-year goal.',
      options: [
        { text: '100% invested in one hot tech company stock your cousin recommended', isCorrect: false, explanation: 'Extreme concentration risk; catastrophic if that company falters.' },
        { text: '60% Nifty 50 Index Fund, 25% Government Debt/FDs, 10% Gold ETF, 5% Liquid Cash', isCorrect: true, explanation: 'Correct! Spreads risk across multi-sector equities, guaranteed debt, defensive gold, and emergency cash.' },
        { text: 'Buying 4 different stocks that all operate in the exact same airline sector', isCorrect: false, explanation: 'Industry concentration: a rise in fuel prices crashes all 4 simultaneously.' },
        { text: 'Keeping 100% in lottery scratch cards', isCorrect: false, explanation: 'Lottery tickets carry negative expected return and are gambling, not investing.' }
      ]
    },
    stillConfused: 'If a farmer grows only tomatoes and a pest destroys his crop, he starves. If he grows tomatoes, wheat, potatoes, and apples, a tomato pest barely impacts his family.',
    searchKeywords: ['dont put eggs in one basket', 'asset allocation', 'risk reduction', 'portfolio balance', 'gold vs equity'],
    relatedFeature: { label: 'Build Portfolio in Simulator', href: '/practice', iconName: 'TrendingUp' },
    relatedLessonId: 'risk-and-diversification',
    order: 1
  },

  // ==========================================
  // 7. 🧾 TAXES
  // ==========================================
  {
    id: 'stcg-ltcg',
    term: 'STCG vs LTCG',
    category: 'Taxes',
    categoryIcon: '🧾',
    difficulty: 'Intermediate',
    simpleOneLiner: 'Taxes on investment profits: Short-Term (under 1 year) vs Long-Term (held 1+ year).',
    definition: 'Capital gains tax classifications in India governing taxation of profits derived from the sale of capital assets based on holding duration.',
    simpleExplanation: 'Sell equity shares in less than 12 months = Short-Term Capital Gains (STCG @ 20%). Hold for more than 12 months = Long-Term Capital Gains (LTCG @ 12.5% with ₹1.25L annual exemption).',
    example: 'Buying shares at ₹1 Lakh and selling for ₹1.5 Lakhs after 14 months: Your ₹50,000 profit is under the ₹1.25 Lakh exemption limit, meaning ZERO tax!',
    explanations: {
      beginner: 'The government rewards patient long-term investors with lower tax rates, and taxes rapid short-term traders with higher rates.',
      normal: 'Under Budget 2024 updates: Equity STCG is taxed at flat 20%. Equity LTCG (held >12 months) is taxed at 12.5% on profits exceeding ₹1.25 Lakhs per financial year.',
      deepDive: 'Debt mutual funds bought after April 1, 2023 are taxed at your marginal income tax slab rate regardless of holding period, eliminating indexation benefits.'
    },
    characterScenario: {
      name: 'Meet Varun',
      avatar: '👨💻',
      story: 'Varun made ₹1,00,000 profit on stocks and sold them after 11 months. He paid 20% STCG (₹20,000 tax). His friend waited just 35 days more to cross 12 months.',
      takeaway: 'His friend paid ₹0 tax because long-term profits under ₹1.25 Lakhs in a financial year are completely tax-exempt!'
    },
    visualDemo: {
      type: 'generic',
      title: 'Holding Period Timeline: Day 365 Threshold',
      subtitle: 'See how crossing the 12-month mark unlocks lower taxes',
      explanation: 'Day 1 to 365: STCG @ 20% on all gains. Day 366 onwards: LTCG @ 12.5% ONLY on profits above ₹1,25,000/year.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Capital Gains Tax Calculator (Budget 2024 Rules)',
      instruction: 'Calculate your exact tax liability based on holding period and profit.',
      defaultValues: { profit: 200000, holdingMonths: 14 }
    },
    quiz: {
      question: 'In India, holding listed equity shares for longer than 12 months qualifies your profits as what?',
      scenario: 'You bought mutual fund units in January 2024 and sold in March 2025.',
      options: [
        { text: 'Tax-free illegal money', isCorrect: false, explanation: 'All legal capital gains must be reported in your ITR.' },
        { text: 'Long-Term Capital Gains (LTCG)', isCorrect: true, explanation: 'Correct! Holding equity for more than 12 months qualifies as LTCG with favorable tax rates.' },
        { text: 'Short-Term Speculative Business Loss', isCorrect: false, explanation: 'Speculative trading applies to intraday equity, not delivery holdings.' },
        { text: 'Guaranteed GST refund', isCorrect: false, explanation: 'GST applies to goods and service consumption, not capital gains.' }
      ]
    },
    stillConfused: 'If you pick fruit green before it ripens, the taxman takes a big bite (20%). If you let it hang on the tree past 1 year, you get to eat most of it tax-free.',
    searchKeywords: ['capital gains', 'budget 2024 tax', 'stcg 20 percent', 'ltcg 12.5 percent', 'income tax return', 'itr 2'],
    relatedFeature: { label: 'Review Tax Basics in Learn', href: '/learn', iconName: 'BookOpen' },
    relatedLessonId: 'silent-tax-inflation',
    order: 1
  },

  // ==========================================
  // 8. 💎 WEALTH
  // ==========================================
  {
    id: 'net-worth',
    term: 'Net Worth',
    category: 'Wealth',
    categoryIcon: '💎',
    difficulty: 'Beginner',
    simpleOneLiner: 'What you OWN minus what you OWE = your true financial scoreboard.',
    definition: 'The quantitative measure of an individual’s financial standing, calculated as total financial and real assets minus total outstanding liabilities.',
    simpleExplanation: 'If you sold everything you have today and paid off every single loan, the cash left in your hand is your net worth.',
    example: 'Assets (₹30L home + ₹5L savings + ₹5L mutual funds = ₹40L) minus Liabilities (₹25L home loan + ₹1L credit card = ₹26L) = ₹14 Lakhs Net Worth.',
    explanations: {
      beginner: 'Net worth is your real wealth score. High salary doesn’t mean wealthy if you have giant debts. A person earning ₹50,000 with zero debt can have a higher net worth than someone earning ₹2 Lakhs drowning in EMIs.',
      normal: 'Assets put money into your pocket or appreciate (stocks, mutual funds, real estate, gold, savings). Liabilities take money out (home loans, car loans, credit card debt).',
      deepDive: 'Tracking Liquid Net Worth (excluding primary residential home) provides your true financial independence runway: dividing liquid net worth by annual living expenses gives your Freedom Number.'
    },
    characterScenario: {
      name: 'Meet Karan vs Tanvi',
      avatar: '👫',
      story: 'Karan earns ₹25 Lakhs/year, drives a luxury luxury sedan on EMI, and wears expensive watches with ₹45 Lakhs in debt. Tanvi earns ₹12 Lakhs/year, lives debt-free, and invested ₹25 Lakhs in mutual funds.',
      takeaway: 'Tanvi has a Net Worth of +₹25 Lakhs. Karan has a Net Worth of -₹15 Lakhs! Looking wealthy is very different from being wealthy.'
    },
    visualDemo: {
      type: 'generic',
      title: 'The Financial Balance Scale',
      subtitle: 'Assets on the left vs Liabilities on the right',
      explanation: 'Assets (Cash, Stocks, Real Estate, Gold) minus Liabilities (Home Loan, Car Loan, Credit Card) = Net Worth.'
    },
    interactiveWidget: {
      type: 'generic',
      title: 'Live Net Worth Calculator',
      instruction: 'Add your assets and subtract your debts to calculate your true score.',
      defaultValues: { cash: 100000, investments: 450000, property: 1500000, debt: 1200000 }
    },
    quiz: {
      question: 'Kunal owns ₹15 Lakhs in mutual funds and ₹2 Lakhs in savings. He has a ₹10 Lakh car loan and ₹1 Lakh credit card bill. What is his Net Worth?',
      scenario: 'Calculate: Total Assets minus Total Liabilities.',
      options: [
        { text: '₹17 Lakhs', isCorrect: false, explanation: 'That is his gross assets before accounting for debt.' },
        { text: '₹6 Lakhs', isCorrect: true, explanation: 'Correct! Total Assets (₹17L) minus Total Liabilities (₹11L) = ₹6 Lakhs Net Worth.' },
        { text: '₹28 Lakhs', isCorrect: false, explanation: 'Adding debt to assets is incorrect.' },
        { text: 'Negative ₹5 Lakhs', isCorrect: false, explanation: 'His assets exceed his liabilities.' }
      ]
    },
    stillConfused: 'It is the difference between what’s inside your safe and the unpaid bills taped to your refrigerator door.',
    searchKeywords: ['wealth calculation', 'assets minus liabilities', 'rich vs wealthy', 'financial independence', 'fire number'],
    relatedFeature: { label: 'Check Portfolio Net Worth', href: '/practice', iconName: 'TrendingUp' },
    relatedLessonId: 'stock-market-basics',
    order: 1
  }
];

// Backward-compatible export
export const GLOSSARY_TERMS = PLAYABLE_CONCEPTS;

// ==========================================
// INTERACTIVE COMPARISONS
// ==========================================
export const CONCEPT_COMPARISONS: ConceptComparison[] = [
  {
    id: 'sip-vs-lumpsum',
    title: 'SIP vs Lump Sum',
    badge: 'Most Popular',
    conceptA: {
      name: 'SIP (Systematic Investment Plan)',
      tag: 'Gradual & Disciplined',
      description: 'Investing a fixed amount every month automatically from your bank account.',
      bestFor: 'Salaried earners, beginners, volatile markets where timing is risky.',
      risk: 'Lower emotional risk due to rupee-cost averaging.',
      example: 'Investing ₹5,000 on the 5th of every month into a Nifty 50 fund.'
    },
    conceptB: {
      name: 'Lump Sum Investment',
      tag: 'One-Time Deployment',
      description: 'Investing a large sum of money all at once in a single transaction.',
      bestFor: 'Windfalls (bonuses, property sale, inheritance), or when markets have heavily crashed.',
      risk: 'Higher timing risk; investing right before a correction can cause paper loss.',
      example: 'Investing a ₹2,00,000 Diwali bonus immediately in one go.'
    },
    verdict: 'If you earn monthly, stick to SIP. If you receive a large lump sum, consider a Systematic Transfer Plan (STP) spreading it over 6–12 months to smooth entry.'
  },
  {
    id: 'stock-vs-mutual-fund',
    title: 'Stock vs Mutual Fund',
    badge: 'Core Investing',
    conceptA: {
      name: 'Individual Stock',
      tag: 'Direct Ownership',
      description: 'Buying direct shares in a single specific company (e.g. Tata Motors, Reliance).',
      bestFor: 'Experienced investors who can analyze balance sheets and enjoy tracking quarterly earnings.',
      risk: 'High concentration risk; company troubles directly impact your capital.',
      example: 'Buying 25 shares of TCS on your Demat account.'
    },
    conceptB: {
      name: 'Mutual Fund',
      tag: 'Diversified Basket',
      description: 'A pooled basket holding 40–80 companies managed by a professional fund manager.',
      bestFor: 'Busy professionals and beginners wanting solid long-term wealth without daily monitoring.',
      risk: 'Low-to-moderate risk; individual company failures have minimal impact.',
      example: 'Investing in a Flexi-Cap fund holding banking, tech, FMCG, and healthcare.'
    },
    verdict: 'Beginners should build an 80% core in broad-market Mutual Funds or Index ETFs before experimenting with individual stock picking.'
  },
  {
    id: 'saving-vs-investing',
    title: 'Saving vs Investing',
    badge: 'Foundation',
    conceptA: {
      name: 'Saving',
      tag: 'Capital Safety',
      description: 'Storing money in guaranteed, liquid places like bank savings accounts or short FDs.',
      bestFor: 'Emergency funds, short-term goals (< 2 years) like holiday trips or gadget purchases.',
      risk: 'Zero market risk, but vulnerable to purchasing power loss due to inflation.',
      example: 'Keeping ₹1,00,000 in an emergency savings account earning 3.5%.'
    },
    conceptB: {
      name: 'Investing',
      tag: 'Wealth Multiplication',
      description: 'Putting money into productive assets (equities, mutual funds, real estate) to beat inflation.',
      bestFor: 'Long-term wealth creation (> 3–5 years) like retirement, child education, or buying a home.',
      risk: 'Short-term price fluctuations, but generates superior long-term inflation-beating returns.',
      example: 'Investing in an equity index fund compounding at 12–14% annually.'
    },
    verdict: 'Saving protects your present; investing secures your future. You need both working in harmony.'
  },
  {
    id: 'debit-vs-credit-card',
    title: 'Debit Card vs Credit Card',
    badge: 'Daily Spending',
    conceptA: {
      name: 'Debit Card',
      tag: 'Spend What You Have',
      description: 'Directly deducts money from your existing savings bank account balance upon swipe.',
      bestFor: 'Disciplined budget control; impossible to accumulate credit debt.',
      risk: 'Weak fraud liability protection compared to credit cards; does not build CIBIL score.',
      example: 'Swiping at the grocery store; your account balance drops immediately.'
    },
    conceptB: {
      name: 'Credit Card',
      tag: '30-45 Day Interest-Free Loan',
      description: 'Bank pays the merchant on your behalf; you settle the full statement balance monthly.',
      bestFor: 'Building 750+ CIBIL score, earning reward points, airport lounge access, fraud protection.',
      risk: 'High risk if unpaid: exorbitant 36–42% annual interest fees and credit score damage.',
      example: 'Paying utility bills with credit card and auto-clearing the total bill on due date.'
    },
    verdict: 'Treat your credit card like a debit card: only swipe what you already have in your bank account and pay the full balance every month without fail.'
  },
  {
    id: 'simple-vs-compound-interest',
    title: 'Simple vs Compound Interest',
    badge: 'Math Power',
    conceptA: {
      name: 'Simple Interest',
      tag: 'Linear Growth',
      description: 'Interest is calculated strictly on the original principal sum only.',
      bestFor: 'Short-term consumer loans and basic informal borrowing.',
      risk: 'Linear growth; does not scale over long timeframes.',
      example: '₹1,00,000 at 10% simple interest earns exactly ₹10,000 every year forever.'
    },
    conceptB: {
      name: 'Compound Interest',
      tag: 'Exponential Snowball',
      description: 'Interest is calculated on the original principal PLUS accumulated past interest.',
      bestFor: 'Retirement portfolios, long-term wealth, mutual funds, and equity investing.',
      risk: 'Can work against you brutally if you hold credit card debt or revolving loans.',
      example: '₹1,00,000 at 10% compound interest earns ₹10,000 in Year 1, ₹11,000 in Year 2, and ₹67,000 in Year 20.'
    },
    verdict: 'Albert Einstein called compound interest the 8th wonder of the world: he who understands it, earns it; he who doesn’t, pays it.'
  },
  {
    id: 'etf-vs-mutual-fund',
    title: 'ETF vs Index Mutual Fund',
    badge: 'Passive Investing',
    conceptA: {
      name: 'ETF (Exchange-Traded Fund)',
      tag: 'Real-Time Traded',
      description: 'Traded continuously on the stock exchange like regular shares during 9:15 AM - 3:30 PM.',
      bestFor: 'Investors with Demat accounts who want intraday liquidity and slightly lower expense ratios.',
      risk: 'Requires Demat account, brokerage fees, and subject to intraday price-NAV tracking error.',
      example: 'Buying NIFTYBEES on Zerodha or Groww at 11:30 AM.'
    },
    conceptB: {
      name: 'Index Mutual Fund',
      tag: 'End-of-Day NAV',
      description: 'Purchased directly through the AMC or mutual fund apps at end-of-day closing NAV.',
      bestFor: 'Automated hands-off SIPs; no Demat account required; zero bid-ask spread worries.',
      risk: 'Cannot trade intraday; transaction executes at 3:30 PM closing NAV.',
      example: 'Automated ₹2,000 SIP in UTI Nifty 50 Index Fund.'
    },
    verdict: 'For automated monthly SIPs, Index Mutual Funds are simpler and zero-hassle. For lump sums with real-time limit orders, ETFs are slightly cheaper.'
  },
  {
    id: 'bull-vs-bear-market',
    title: 'Bull Market vs Bear Market',
    badge: 'Market Sentiment',
    conceptA: {
      name: 'Bull Market',
      tag: 'Optimism & Expansion',
      description: 'Sustained rising asset prices, strong economic GDP growth, high corporate earnings.',
      bestFor: 'Portfolio growth, IPO launches, strong employment sentiment.',
      risk: 'Can breed investor complacency, speculative bubbles, and over-valuation.',
      example: 'Nifty rising from 15,000 to 22,000 as foreign and domestic inflows surge.'
    },
    conceptB: {
      name: 'Bear Market',
      tag: 'Fear & Discount',
      description: 'Market decline of 20%+ from peak accompanied by negative news and economic contraction.',
      bestFor: 'Value investors accumulating quality companies and index funds at huge discounts.',
      risk: 'Emotional panic selling; severe volatility; temporary portfolio paper drawdowns.',
      example: 'Global market crash in early 2020 during lockdown uncertainty.'
    },
    verdict: 'Bull markets make you feel smart; bear markets make you truly wealthy—if you keep investing during the discounts.'
  }
];

// ==========================================
// DAILY CHALLENGES POOL
// ==========================================
export const DAILY_CHALLENGES: DailyFinanceChallenge[] = [
  {
    id: 'daily-1',
    title: 'The Concentration Dilemma',
    question: 'You have ₹50,000 saved from your salary. Would putting 100% of it into one trending stock be considered properly diversified?',
    context: 'A colleague tells you a small pharmaceutical stock is guaranteed to double in 3 weeks.',
    options: [
      { id: 'a', text: 'Yes, because investing in 1 stock is simpler to track', isCorrect: false, explanation: 'Putting all capital into 1 company exposes you to catastrophic concentration risk.' },
      { id: 'b', text: 'No, true diversification requires spreading capital across multiple companies or asset classes', isCorrect: true, explanation: 'Spot on! If that single company runs into legal or business trouble, you could lose everything. True diversification spreads your eggs across multiple baskets.' },
      { id: 'c', text: 'Yes, because stock prices never decrease over 1 month', isCorrect: false, explanation: 'Individual stocks can easily drop 30-50% in weeks.' }
    ],
    xpReward: 25
  },
  {
    id: 'daily-2',
    title: 'The Minimum Due Trap',
    question: 'Your credit card bill arrives for ₹45,000 with a "Minimum Amount Due" of ₹2,250. What happens if you pay ONLY the minimum due?',
    context: 'You have enough money in your savings account to pay the full bill.',
    options: [
      { id: 'a', text: 'The bank waives all interest as a reward for paying on time', isCorrect: false, explanation: 'Banks charge 36% to 42% annualized interest on the remaining ₹42,750 balance!' },
      { id: 'b', text: 'You enter a debt spiral paying 36–42% annual interest on the remaining ₹42,750 balance', isCorrect: true, explanation: 'Correct! Minimum due only protects you from late penalty fees; the remaining balance attracts brutal interest fees that compound daily.' },
      { id: 'c', text: 'Your CIBIL score automatically jumps to 900', isCorrect: false, explanation: 'Revolving credit card debt hurts your credit utilization ratio.' }
    ],
    xpReward: 25
  },
  {
    id: 'daily-3',
    title: 'The Inflation Reality Check',
    question: 'If you leave ₹1,00,000 cash in a zero-interest locker for 12 years while inflation averages 6%, what happens to your purchasing power?',
    context: 'You want to preserve your hard-earned savings.',
    options: [
      { id: 'a', text: 'It stays exactly ₹1,00,000 in purchasing power because cash is risk-free', isCorrect: false, explanation: 'Nominal value stays same, but real purchasing power is halved.' },
      { id: 'b', text: 'Your purchasing power cuts roughly in half (Rule of 72: 72/6 = 12 years)', isCorrect: true, explanation: 'Bravo! Using the Rule of 72, at 6% inflation, prices double in 12 years, meaning your ₹1,00,000 can only buy what ₹50,000 buys today!' },
      { id: 'c', text: 'The money doubles automatically due to government currency printing', isCorrect: false, explanation: 'Currency printing causes inflation, which reduces value.' }
    ],
    xpReward: 25
  },
  {
    id: 'daily-4',
    title: 'The Market Crash Opportunity',
    question: 'The Indian stock market drops 18% following an unexpected geopolitical crisis. What is the most financially sound action for an ongoing monthly SIP?',
    context: 'Your investment horizon for this money is 15 years.',
    options: [
      { id: 'a', text: 'Stop the SIP immediately and sell everything to protect whatever cash is left', isCorrect: false, explanation: 'Selling locks in temporary paper loss into permanent real loss.' },
      { id: 'b', text: 'Let the SIP run automatically, which buys more mutual fund units at bargain prices', isCorrect: true, explanation: 'Excellent! Bear market dips are when SIPs acquire the most units per rupee, supercharging returns when the market eventually recovers.' },
      { id: 'c', text: 'Borrow emergency money from relatives to buy lottery tickets', isCorrect: false, explanation: 'Gambling is never an investment strategy.' }
    ],
    xpReward: 25
  }
];
