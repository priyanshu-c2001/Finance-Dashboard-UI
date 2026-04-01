// ─── Category Definitions ───────────────────────────────────────────
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', icon: '🏠', color: '#3354F4' },
  { id: 'food', label: 'Food', icon: '🛒', color: '#F59E0B' },
  { id: 'transport', label: 'Transport', icon: '🚗', color: '#6B7280' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬', color: '#EF4444' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: '#8B5CF6' },
  { id: 'utilities', label: 'Utilities', icon: '⚡', color: '#10B981' },
  { id: 'healthcare', label: 'Healthcare', icon: '🏥', color: '#EC4899' },
  { id: 'subscriptions', label: 'Subscriptions', icon: '📱', color: '#F97316' },
  { id: 'income', label: 'Income', icon: '💰', color: '#22C55E' },
  { id: 'investment', label: 'Investment', icon: '📈', color: '#06B6D4' },
];

export const getCategoryById = (id) => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

// ─── User Profile ───────────────────────────────────────────────────
export const USER_PROFILE = {
  name: 'Julian Montgomery',
  title: 'Senior Financial Architect',
  email: 'j.montgomery@architect.finance',
  avatar: null,
  currency: 'USD',
};

// ─── Transactions ───────────────────────────────────────────────────
let txId = 1;
const tx = (date, description, category, type, amount, status = 'completed') => ({
  id: txId++,
  date,
  description,
  category,
  type,
  amount: Math.abs(amount),
  status,
});

export const INITIAL_TRANSACTIONS = [
  // October 2023
  tx('2023-10-24', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-10-22', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-10-21', 'Whole Foods Market', 'food', 'expense', 182.40),
  tx('2023-10-20', 'Netflix Subscription', 'subscriptions', 'expense', 19.99),
  tx('2023-10-19', 'Uber Technologies', 'transport', 'expense', 45.12),
  tx('2023-10-18', 'Central Mortgage', 'housing', 'expense', 800.00),
  tx('2023-10-17', 'Apple Store Online', 'shopping', 'expense', 1299.00),
  tx('2023-10-16', 'Trader Joe\'s', 'food', 'expense', 94.30),
  tx('2023-10-15', 'Freelance — Logo Design', 'income', 'income', 1200.00),
  tx('2023-10-14', 'Electric Bill — ConEd', 'utilities', 'expense', 128.50),
  tx('2023-10-13', 'Spotify Premium', 'subscriptions', 'expense', 14.99),
  tx('2023-10-12', 'The Gilded Fork', 'food', 'expense', 184.20),
  tx('2023-10-11', 'Gas Station — Shell', 'transport', 'expense', 62.00),
  tx('2023-10-10', 'Amazon Purchase', 'shopping', 'expense', 247.89),
  tx('2023-10-09', 'Dr. Smith — Annual Checkup', 'healthcare', 'expense', 180.00),
  tx('2023-10-08', 'Investment Dividend — AAPL', 'investment', 'income', 320.00),
  tx('2023-10-05', 'Internet Bill — Spectrum', 'utilities', 'expense', 79.99),
  tx('2023-10-03', 'Target — Home Goods', 'shopping', 'expense', 156.30),
  tx('2023-10-01', 'Gym Membership', 'healthcare', 'expense', 49.99),

  // September 2023  
  tx('2023-09-25', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-09-23', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-09-22', 'Costco Wholesale', 'food', 'expense', 312.45),
  tx('2023-09-20', 'Movie Night — AMC', 'entertainment', 'expense', 38.00),
  tx('2023-09-18', 'Lyft Rides', 'transport', 'expense', 28.50),
  tx('2023-09-16', 'Adobe Creative Cloud', 'subscriptions', 'expense', 54.99),
  tx('2023-09-14', 'Central Mortgage', 'housing', 'expense', 800.00),
  tx('2023-09-12', 'Freelance — Website Redesign', 'income', 'income', 2500.00),
  tx('2023-09-10', 'Pharmacy — CVS', 'healthcare', 'expense', 67.80),
  tx('2023-09-08', 'Water Bill', 'utilities', 'expense', 45.00),
  tx('2023-09-05', 'Zara — Fall Collection', 'shopping', 'expense', 289.99),
  tx('2023-09-03', 'Concert Tickets', 'entertainment', 'expense', 150.00),
  tx('2023-09-01', 'Investment Dividend — MSFT', 'investment', 'income', 185.00),

  // August 2023
  tx('2023-08-28', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-08-25', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-08-23', 'Whole Foods Market', 'food', 'expense', 204.60),
  tx('2023-08-20', 'Disney+ Annual', 'subscriptions', 'expense', 139.99),
  tx('2023-08-18', 'Electric Bill — ConEd', 'utilities', 'expense', 145.00),
  tx('2023-08-15', 'Car Maintenance — Jiffy Lube', 'transport', 'expense', 189.99),
  tx('2023-08-12', 'Best Buy — Electronics', 'shopping', 'expense', 599.99),
  tx('2023-08-10', 'Chipotle Catering', 'food', 'expense', 98.50),
  tx('2023-08-08', 'Investment Dividend — VTI', 'investment', 'income', 410.00),
  tx('2023-08-05', 'Dental Cleaning', 'healthcare', 'expense', 225.00),
  tx('2023-08-02', 'Freelance — App Icons', 'income', 'income', 800.00),

  // July 2023
  tx('2023-07-27', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-07-25', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-07-22', 'Safeway Groceries', 'food', 'expense', 167.30),
  tx('2023-07-20', 'Broadway Show', 'entertainment', 'expense', 225.00),
  tx('2023-07-18', 'Uber Rides', 'transport', 'expense', 55.80),
  tx('2023-07-15', 'Central Mortgage', 'housing', 'expense', 800.00),
  tx('2023-07-12', 'Amazon Prime Day', 'shopping', 'expense', 432.10),
  tx('2023-07-10', 'Gas Bill', 'utilities', 'expense', 38.00),
  tx('2023-07-08', 'Freelance — Branding', 'income', 'income', 1800.00),
  tx('2023-07-05', 'Investment Dividend — SPY', 'investment', 'income', 275.00),
  tx('2023-07-02', 'Eye Exam', 'healthcare', 'expense', 150.00),

  // June 2023
  tx('2023-06-28', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-06-25', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-06-22', 'Trader Joe\'s', 'food', 'expense', 145.90),
  tx('2023-06-20', 'Gaming — Steam Sale', 'entertainment', 'expense', 89.97),
  tx('2023-06-18', 'Parking Garage', 'transport', 'expense', 120.00),
  tx('2023-06-15', 'Nike — Running Shoes', 'shopping', 'expense', 179.99),
  tx('2023-06-12', 'Internet Bill — Spectrum', 'utilities', 'expense', 79.99),
  tx('2023-06-10', 'Freelance — Illustration', 'income', 'income', 650.00),
  tx('2023-06-05', 'Gym Membership', 'healthcare', 'expense', 49.99),
  tx('2023-06-02', 'Investment Dividend — QQQ', 'investment', 'income', 198.00),

  // May 2023
  tx('2023-05-26', 'Monthly Salary — Architect Finance', 'income', 'income', 8450.00),
  tx('2023-05-24', 'Monthly Rent — Downtown Studio', 'housing', 'expense', 2400.00),
  tx('2023-05-22', 'Costco Wholesale', 'food', 'expense', 278.60),
  tx('2023-05-19', 'Concert — Madison Square', 'entertainment', 'expense', 195.00),
  tx('2023-05-17', 'Uber Pool', 'transport', 'expense', 32.40),
  tx('2023-05-15', 'H&M — Summer Wear', 'shopping', 'expense', 134.50),
  tx('2023-05-12', 'Electric Bill — ConEd', 'utilities', 'expense', 112.00),
  tx('2023-05-10', 'Spotify + Hulu Bundle', 'subscriptions', 'expense', 19.99),
  tx('2023-05-08', 'Freelance — Pitch Deck', 'income', 'income', 1500.00),
  tx('2023-05-05', 'Prescription — Pharmacy', 'healthcare', 'expense', 89.50),
  tx('2023-05-02', 'Investment Dividend — AMZN', 'investment', 'income', 155.00),
];

// ─── Monthly Budget Data (for charts) ──────────────────────────────
export const MONTHLY_DATA = [
  { month: 'May', income: 10105, expenses: 7262 },
  { month: 'Jun', income: 9298, expenses: 5066 },
  { month: 'Jul', income: 10525, expenses: 4268 },
  { month: 'Aug', income: 9660, expenses: 4003 },
  { month: 'Sep', income: 11135, expenses: 4186 },
  { month: 'Oct', income: 9970, expenses: 5744 },
];

// ─── Balance Trend (daily snapshots for last 30 days) ───────────────
export const BALANCE_TREND = [
  38200, 38450, 37800, 37200, 36900, 36500, 35800, 35200, 34800, 35500,
  36200, 37100, 38000, 39200, 40100, 39500, 38800, 37600, 36900, 37800,
  38500, 39800, 41200, 42500, 43800, 44200, 43900, 44500, 45000, 45230,
];

export const BALANCE_TREND_LABELS = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2023, 9, i + 1);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
});
