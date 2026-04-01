import { getCategoryById } from '../data/mockData';

/**
 * Calculate total income from transactions
 */
export const calcTotalIncome = (transactions) =>
  transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

/**
 * Calculate total expenses from transactions
 */
export const calcTotalExpenses = (transactions) =>
  transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

/**
 * Calculate net balance
 */
export const calcBalance = (transactions) =>
  calcTotalIncome(transactions) - calcTotalExpenses(transactions);

/**
 * Get spending breakdown by category
 */
export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryMap = {};

  expenses.forEach(t => {
    if (!categoryMap[t.category]) {
      categoryMap[t.category] = 0;
    }
    categoryMap[t.category] += t.amount;
  });

  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  return Object.entries(categoryMap)
    .map(([id, amount]) => ({
      ...getCategoryById(id),
      amount,
      percentage: total > 0 ? ((amount / total) * 100).toFixed(1) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
};

/**
 * Get the highest spending category
 */
export const getHighestCategory = (transactions) => {
  const breakdown = getSpendingByCategory(transactions);
  return breakdown.length > 0 ? breakdown[0] : null;
};

/**
 * Calculate savings rate
 */
export const calcSavingsRate = (transactions) => {
  const income = calcTotalIncome(transactions);
  const expenses = calcTotalExpenses(transactions);
  if (income === 0) return 0;
  return ((income - expenses) / income) * 100;
};

/**
 * Get top merchant by frequency
 */
export const getTopMerchant = (transactions) => {
  const freq = {};
  transactions.forEach(t => {
    const key = t.description.split('—')[0].trim();
    freq[key] = (freq[key] || 0) + 1;
  });
  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
  return sorted.length > 0 ? { name: sorted[0][0], count: sorted[0][1] } : null;
};

/**
 * Get monthly comparison data for income vs expenses
 */
export const getMonthlyComparison = (transactions) => {
  const months = {};
  transactions.forEach(t => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!months[key]) months[key] = { income: 0, expenses: 0 };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expenses += t.amount;
  });
  return Object.entries(months)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([key, data]) => ({
      month: new Date(key + '-01').toLocaleDateString('en-US', { month: 'short' }),
      ...data,
    }));
};

/**
 * Calculate net cash flow
 */
export const calcNetCashFlow = (transactions) => {
  return calcTotalIncome(transactions) - calcTotalExpenses(transactions);
};

/**
 * Filter transactions by parameters
 */
export const filterTransactions = (transactions, filters) => {
  let result = [...transactions];

  if (filters.type && filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }

  if (filters.category && filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category);
  }

  if (filters.search) {
    const search = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(search) ||
      t.category.toLowerCase().includes(search)
    );
  }

  if (filters.period) {
    const now = new Date('2023-10-25');
    let startDate;
    switch (filters.period) {
      case '7':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = null;
    }
    if (startDate) {
      result = result.filter(t => new Date(t.date) >= startDate);
    }
  }

  // Sort by date (newest first)
  result.sort((a, b) => new Date(b.date) - new Date(a.date));

  return result;
};
