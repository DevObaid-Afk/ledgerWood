import { useMemo } from 'react';
import { categories as defaultCategories, transactions as defaultTransactions } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export function useMetrics() {
  const transactions = useAppStore((state) => state.transactions);
  const categories = useAppStore((state) => state.categories);

  return useMemo(() => {
    const safeTransactions = Array.isArray(transactions) ? transactions : defaultTransactions;
    const safeCategories = Array.isArray(categories) ? categories : defaultCategories;
    const income = safeTransactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
    const expenses = safeTransactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
    const savings = income - expenses;
    const categorySpend = safeCategories.reduce((acc, category) => {
      acc[category.name] = safeTransactions
        .filter((item) => item.category === category.name && item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0);
      return acc;
    }, {});
    const balance = savings + 9800;

    return { income, expenses, savings, balance, categorySpend };
  }, [categories, transactions]);
}
