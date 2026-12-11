export interface ExpenseItem {
  id: string;
  name: string;
  amount: number;
  description: string;
  category: string;
  isEssential: boolean; // Based on the scenario
  feedbackIfSkipped?: string;
  feedbackIfSpent?: string;
}

export interface BudgetScenario {
  id: string;
  characterName: string;
  characterRole: string;
  avatar: string;
  story: string;
  totalBudget: number;
  expenses: ExpenseItem[];
}

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    id: 's1',
    characterName: 'Aisha',
    characterRole: 'College Student',
    avatar: '👩🏽‍🎓',
    story: 'Aisha has a monthly allowance of ₹5,000. She needs to cover her basic transport to college and mobile recharge, but she also wants to save up for a new pair of headphones (₹1,500). Help her allocate her budget.',
    totalBudget: 5000,
    expenses: [
      {
        id: 'e1',
        name: 'Bus Pass',
        amount: 800,
        description: 'Monthly pass to commute to college.',
        category: 'Transport',
        isEssential: true,
        feedbackIfSkipped: 'Skipping the bus pass means Aisha will have to pay daily fares, which might cost more, or walk very far.',
      },
      {
        id: 'e2',
        name: 'Mobile Recharge',
        amount: 300,
        description: 'Prepaid data and calling plan.',
        category: 'Utility',
        isEssential: true,
      },
      {
        id: 'e3',
        name: 'Headphones Fund',
        amount: 1500,
        description: 'Saving up for good noise-cancelling headphones for studying.',
        category: 'Goal',
        isEssential: false,
        feedbackIfSpent: 'Great job saving towards her goal!',
      },
      {
        id: 'e4',
        name: 'Weekend Movie',
        amount: 600,
        description: 'Going out with friends.',
        category: 'Entertainment',
        isEssential: false,
      },
      {
        id: 'e5',
        name: 'Cafe Study Snacks',
        amount: 1200,
        description: 'Coffee and snacks while studying at cafes.',
        category: 'Food',
        isEssential: false,
        feedbackIfSpent: 'Spending ₹1,200 on cafe snacks takes a large chunk of her budget. She could study in the library for free.',
      },
      {
        id: 'e6',
        name: 'Emergency Savings',
        amount: 500,
        description: 'Adding a little to her rainy-day fund.',
        category: 'Savings',
        isEssential: true,
      }
    ]
  },
  {
    id: 's2',
    characterName: 'Rahul',
    characterRole: 'First Job',
    avatar: '👨🏽‍💻',
    story: 'Rahul just got his first salary of ₹25,000. He stays with roommates and needs to manage rent, groceries, and wants to start an emergency fund.',
    totalBudget: 25000,
    expenses: [
      {
        id: 'r1',
        name: 'Rent & Utilities',
        amount: 8000,
        description: 'His share of the apartment rent and electricity.',
        category: 'Housing',
        isEssential: true,
        feedbackIfSkipped: 'You cannot skip rent!',
      },
      {
        id: 'r2',
        name: 'Groceries',
        amount: 4000,
        description: 'Basic food supplies for the month.',
        category: 'Food',
        isEssential: true,
      },
      {
        id: 'r3',
        name: 'Emergency Fund',
        amount: 5000,
        description: 'Building a 3-month safety net.',
        category: 'Savings',
        isEssential: true,
        feedbackIfSkipped: 'Building an emergency fund should be a top priority for Rahul right now.',
      },
      {
        id: 'r4',
        name: 'New Sneakers',
        amount: 6000,
        description: 'A trendy pair of shoes he has been eyeing.',
        category: 'Wants',
        isEssential: false,
        feedbackIfSpent: 'Sneakers are nice, but spending 24% of his income on them might strain his budget.',
      },
      {
        id: 'r5',
        name: 'Streaming Subscriptions',
        amount: 800,
        description: 'Netflix, Spotify, etc.',
        category: 'Entertainment',
        isEssential: false,
      },
      {
        id: 'r6',
        name: 'Eating Out',
        amount: 3000,
        description: 'Ordering food and dining out on weekends.',
        category: 'Food',
        isEssential: false,
      }
    ]
  }
];
