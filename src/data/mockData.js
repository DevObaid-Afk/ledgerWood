export const sampleUser = {
  id: 'usr_obaid',
  name: 'Obaid',
  email: 'obaid@ledgerwood.app',
  role: 'Founder plan',
  currency: 'USD',
  theme: 'light',
  avatar: '',
  notifications: true,
  rememberMe: true,
};

export const accounts = [
  { id: 'acc_1', name: 'Main Bank', type: 'Bank', balance: 16840 },
  { id: 'acc_2', name: 'Cash Reserve', type: 'Cash', balance: 2340 },
  { id: 'acc_3', name: 'Travel Wallet', type: 'Wallet', balance: 980 },
];

export const categories = [
  { id: 'cat_food', name: 'Food & Dining', budget: 1200, spent: 1015, color: '#8a5a3b' },
  { id: 'cat_transport', name: 'Transport', budget: 500, spent: 330, color: '#b08d57' },
  { id: 'cat_rent', name: 'Housing', budget: 2400, spent: 2400, color: '#6b422b' },
  { id: 'cat_growth', name: 'Learning', budget: 420, spent: 290, color: '#7b7a58' },
  { id: 'cat_health', name: 'Health', budget: 380, spent: 305, color: '#a2674b' },
];

export const transactions = [
  {
    id: 'txn_1',
    title: 'April Salary',
    type: 'income',
    amount: 7200,
    category: 'Salary',
    account: 'Main Bank',
    paymentMethod: 'Bank transfer',
    date: '2026-04-01',
    notes: 'Primary monthly payroll',
  },
  {
    id: 'txn_2',
    title: 'Atelier Grocer',
    type: 'expense',
    amount: 182,
    category: 'Food & Dining',
    account: 'Main Bank',
    paymentMethod: 'Debit card',
    date: '2026-04-18',
    notes: 'Weekly stock-up',
  },
  {
    id: 'txn_3',
    title: 'Studio Rent',
    type: 'expense',
    amount: 2400,
    category: 'Housing',
    account: 'Main Bank',
    paymentMethod: 'ACH',
    date: '2026-04-05',
    notes: 'Monthly apartment payment',
  },
  {
    id: 'txn_4',
    title: 'Client Retainer',
    type: 'income',
    amount: 2300,
    category: 'Consulting',
    account: 'Cash Reserve',
    paymentMethod: 'Wire',
    date: '2026-04-12',
    notes: 'Q2 product advisory',
  },
  {
    id: 'txn_5',
    title: 'Metro Pass',
    type: 'expense',
    amount: 124,
    category: 'Transport',
    account: 'Travel Wallet',
    paymentMethod: 'Apple Pay',
    date: '2026-04-09',
    notes: 'Monthly commute',
  },
];

export const monthlyTrend = [
  { month: 'Jan', income: 8400, expense: 6200, savings: 2200 },
  { month: 'Feb', income: 8100, expense: 5900, savings: 2200 },
  { month: 'Mar', income: 9150, expense: 6540, savings: 2610 },
  { month: 'Apr', income: 9500, expense: 6025, savings: 3475 },
];

export const savingsGoals = [
  { id: 'goal_1', title: 'Emergency cushion', current: 8400, target: 12000 },
  { id: 'goal_2', title: 'Studio redesign', current: 4200, target: 8000 },
];

export const recurringBills = [
  { id: 'bill_1', title: 'Internet', amount: 75, dueDate: 'Apr 27', status: 'Upcoming' },
  { id: 'bill_2', title: 'Adobe Creative Cloud', amount: 56, dueDate: 'Apr 30', status: 'Upcoming' },
  { id: 'bill_3', title: 'Gym membership', amount: 40, dueDate: 'May 2', status: 'Autopay' },
];

export const insightCards = [
  'You spent 18% more on food this month compared with March.',
  'Transport expenses dropped 12% after switching to a monthly pass.',
  'Your savings rate climbed to 36%, the strongest this quarter.',
];

export const testimonials = [
  {
    name: 'Ayesha Karim',
    role: 'Creative Director',
    quote: 'Ledgerwood feels like a private banking dashboard built for independent operators.',
  },
  {
    name: 'Hassan Malik',
    role: 'Startup Founder',
    quote: 'The budget insights are sharp, the product feels premium, and the workflow is frictionless.',
  },
  {
    name: 'Noor Ahmed',
    role: 'Consultant',
    quote: 'The tone, spacing, and analytics make money management feel calm instead of stressful.',
  },
];
