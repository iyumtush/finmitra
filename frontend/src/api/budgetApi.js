/**
 * FinMitra Budget API (Java Spring Boot REST Connector)
 * Features Instant Local Optimistic Persistence + Fast Backend Sync.
 */

import { transactionApi } from './transactionApi';

const LOCAL_BUDGET_KEY = 'finmitra_cached_budgets';

const getAuthHeaders = () => {
  const token = localStorage.getItem('finmitra_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

const getLocalBudgets = () => {
  try {
    const raw = localStorage.getItem(LOCAL_BUDGET_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalBudgets = (budgets) => {
  try {
    localStorage.setItem(LOCAL_BUDGET_KEY, JSON.stringify(budgets));
  } catch (e) {
    console.warn('Could not save local budgets:', e);
  }
};

const notifyDataUpdated = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('finmitra_data_updated'));
  }
};

export const budgetApi = {
  getBudgets: async () => {
    let budgets = getLocalBudgets();

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch('/api/budgets', {
        headers: getAuthHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const serverBudgets = await res.json();
        if (Array.isArray(serverBudgets) && serverBudgets.length > 0) {
          budgets = serverBudgets;
          saveLocalBudgets(budgets);
        }
      }
    } catch (err) {
      console.warn('Backend budgets fetch deferred/offline, using local cache:', err.message);
    }

    // Fetch transactions to compute spent amounts per category
    let transactions = [];
    try {
      transactions = await transactionApi.getTransactions();
    } catch (e) {
      console.warn('Failed to fetch transactions for budget calculation:', e);
    }

    const spentPerCategory = {};
    transactions.forEach((t) => {
      const typeUpper = (t.type || '').toUpperCase();
      if (typeUpper === 'EXPENSE') {
        const cat = t.category;
        spentPerCategory[cat] = (spentPerCategory[cat] || 0) + Number(t.amount || 0);
      }
    });

    return (Array.isArray(budgets) ? budgets : []).map((b) => ({
      ...b,
      limitAmount: b.limitAmount !== undefined ? b.limitAmount : b.limit_amount,
      spentAmount: b.spentAmount !== undefined ? b.spentAmount : (spentPerCategory[b.category] || 0)
    }));
  },

  setBudget: async (budgetData) => {
    const cat = budgetData.category;
    const limit = parseFloat(budgetData.limitAmount || budgetData.amount || 0);
    const item = {
      category: cat,
      limitAmount: limit,
      limit_amount: limit
    };

    // 1. Optimistic instant local save (0ms - UI updates immediately)
    const current = getLocalBudgets();
    const updated = [...current.filter(b => b.category !== cat), item];
    saveLocalBudgets(updated);
    notifyDataUpdated();

    // 2. Concurrently sync with Java backend
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch('/api/budgets', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ category: cat, limitAmount: limit }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        return {
          ...data,
          limitAmount: data.limitAmount !== undefined ? data.limitAmount : data.limit_amount
        };
      }
    } catch (err) {
      console.warn('Backend sync for budget deferred/offline:', err.message);
    }

    return item;
  }
};
